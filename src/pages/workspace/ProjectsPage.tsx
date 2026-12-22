import React, { useCallback, useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { Plus, Trash2 } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useApp } from '../../context/AppContext';
import { db } from '../../lib/firebase';
import { handleFirestoreError, OperationType } from '../../lib/firestoreError';
import { formatCurrency, type CurrencyCode } from '../../utils/pricingEngine';
import { calculateProjectHealth } from '../../utils/projectHealth';

type ProjectStatus =
  | 'discovery'
  | 'planning'
  | 'design'
  | 'development'
  | 'testing'
  | 'deployment'
  | 'completed'
  | 'on_hold';

type TaskStatus = 'backlog' | 'in_progress' | 'review' | 'done';

interface ProjectDoc {
  id: string;
  title: string;
  clientName?: string;
  clientUid: string;
  status: ProjectStatus;
  progress: number;
  budget: number;
  spent?: number;
  currency: CurrencyCode;
  deadline?: string;
  managerName?: string;
}

interface TaskDoc {
  id: string;
  title: string;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignee?: string;
  dueDate?: string;
}

const TASK_COLS: TaskStatus[] = ['backlog', 'in_progress', 'review', 'done'];

const TASK_COL_FA: Record<TaskStatus, string> = {
  backlog: 'در انتظار',
  in_progress: 'در حال اجرا',
  review: 'در حال بررسی',
  done: 'انجام‌شده',
};

const PROJ_STATUS_FA: Record<ProjectStatus, string> = {
  discovery: 'نیازسنجی',
  planning: 'برنامه‌ریزی',
  design: 'طراحی',
  development: 'توسعه',
  testing: 'آزمایش',
  deployment: 'استقرار',
  completed: 'تکمیل‌شده',
  on_hold: 'متوقف',
};

const INPUT_CLASS =
  'min-h-[40px] px-3 py-2 rounded-xl border border-[#191919]/15 bg-white text-xs text-[#191919] placeholder:text-[#6B6B73]/70 focus:outline-none focus:border-[#191919]';

export default function ProjectsPage() {
  const { isAdmin, user } = useApp();
  const [projects, setProjects] = useState<ProjectDoc[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [tasks, setTasks] = useState<TaskDoc[]>([]);
  const [loading, setLoading] = useState(true);

  const [showAddProj, setShowAddProj] = useState(false);
  const [title, setTitle] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientUid, setClientUid] = useState('');
  const [budget, setBudget] = useState('40000000');
  const [deadline, setDeadline] = useState('');

  const [taskTitle, setTaskTitle] = useState('');
  const [taskPriority, setTaskPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('medium');

  const loadProjects = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    try {
      const snap = await getDocs(
        query(collection(db, 'projects'), orderBy('createdAt', 'desc'), limit(50))
      );
      const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ProjectDoc, 'id'>) }));
      setProjects(list);
      if (list.length > 0 && !selectedProjectId) {
        setSelectedProjectId(list[0].id);
      }
    } finally {
      setLoading(false);
    }
  }, [isAdmin, selectedProjectId]);

  const loadTasks = useCallback(async (projId: string) => {
    const snap = await getDocs(
      query(collection(db, 'projects', projId, 'tasks'), orderBy('createdAt', 'desc'), limit(100))
    );
    setTasks(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TaskDoc, 'id'>) })));
  }, []);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  useEffect(() => {
    if (selectedProjectId) {
      void loadTasks(selectedProjectId);
    } else {
      setTasks([]);
    }
  }, [selectedProjectId, loadTasks]);

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const ref = await addDoc(collection(db, 'projects'), {
        title: title.trim().slice(0, 160),
        ...(clientName.trim() ? { clientName: clientName.trim().slice(0, 140) } : {}),
        clientUid: clientUid.trim() || user?.uid || 'client-pending',
        status: 'planning',
        progress: 10,
        budget: Math.max(0, Number(budget) || 0),
        spent: 0,
        currency: 'TOMAN',
        ...(deadline ? { deadline } : {}),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setTitle('');
      setClientName('');
      setClientUid('');
      setDeadline('');
      setShowAddProj(false);
      await loadProjects();
      setSelectedProjectId(ref.id);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'projects');
    }
  };

  const handleUpdateProgress = async (projId: string, progress: number) => {
    try {
      await updateDoc(doc(db, 'projects', projId), {
        progress,
        ...(progress === 100 ? { status: 'completed' } : {}),
        updatedAt: serverTimestamp(),
      });
      setProjects((prev) => prev.map((p) => (p.id === projId ? { ...p, progress } : p)));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `projects/${projId}`);
    }
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectId || !taskTitle.trim()) return;
    try {
      await addDoc(collection(db, 'projects', selectedProjectId, 'tasks'), {
        title: taskTitle.trim().slice(0, 160),
        status: 'backlog',
        priority: taskPriority,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setTaskTitle('');
      await loadTasks(selectedProjectId);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `projects/${selectedProjectId}/tasks`);
    }
  };

  const handleMoveTask = async (taskId: string, status: TaskStatus) => {
    if (!selectedProjectId) return;
    try {
      await updateDoc(doc(db, 'projects', selectedProjectId, 'tasks', taskId), {
        status,
        updatedAt: serverTimestamp(),
      });
      setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status } : t)));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `projects/${selectedProjectId}/tasks/${taskId}`);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!selectedProjectId) return;
    try {
      await deleteDoc(doc(db, 'projects', selectedProjectId, 'tasks', taskId));
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `projects/${selectedProjectId}/tasks/${taskId}`);
    }
  };

  const selectedProject = projects.find((p) => p.id === selectedProjectId) || null;

  return (
    <WorkspaceLayout title="عملیات پروژه و تسک‌ها" requireAdmin>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#4B4B52]">
            مدیریت پروژه‌ها، درصد پیشرفت، امتیاز سلامت اجرا و بورد وظایف.
          </p>
          <button
            type="button"
            onClick={() => setShowAddProj((s) => !s)}
            className="inline-flex min-h-[40px] items-center gap-1.5 px-4 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer hover:bg-[#2B2B30]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>پروژه جدید</span>
          </button>
        </div>

        {showAddProj && (
          <form
            onSubmit={handleCreateProject}
            className="p-5 rounded-2xl border border-[#191919]/10 bg-white grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            <input required minLength={2} placeholder="عنوان پروژه *" value={title} onChange={(e) => setTitle(e.target.value)} className={INPUT_CLASS} />
            <input placeholder="نام مشتری" value={clientName} onChange={(e) => setClientName(e.target.value)} className={INPUT_CLASS} />
            <input dir="ltr" placeholder="UID مشتری (برای پورتال)" value={clientUid} onChange={(e) => setClientUid(e.target.value)} className={INPUT_CLASS} />
            <input required type="number" min={0} placeholder="بودجه به تومان" value={budget} onChange={(e) => setBudget(e.target.value)} className={INPUT_CLASS} />
            <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className={INPUT_CLASS} />
            <div className="flex items-center px-2 text-xs text-[#9A7000] font-semibold">
              واحد بودجه: تومان
            </div>
            <button type="submit" className="min-h-[40px] px-6 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer sm:w-fit hover:bg-[#2B2B30]">
              ایجاد پروژه
            </button>
          </form>
        )}

        {loading ? (
          <div className="text-xs text-[#6B6B73]">در حال بارگذاری...</div>
        ) : projects.length === 0 ? (
          <div className="p-10 rounded-2xl border border-[#191919]/10 bg-white text-center text-xs text-[#6B6B73]">
            هنوز پروژه‌ای ثبت نشده است. با دکمه بالا اولین پروژه را ایجاد کنید.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-3">
              {projects.map((p) => {
                const daysLeft = p.deadline
                  ? Math.ceil((new Date(p.deadline).getTime() - Date.now()) / 86_400_000)
                  : 30;
                const health = calculateProjectHealth({
                  progress: p.progress,
                  budget: p.budget,
                  spent: p.spent || 0,
                  overdueTasks: 0,
                  daysUntilDeadline: daysLeft,
                });
                const selected = p.id === selectedProjectId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedProjectId(p.id)}
                    className={`w-full text-start p-4 rounded-2xl border transition-colors cursor-pointer space-y-2 ${
                      selected
                        ? 'border-[#191919] bg-white shadow-[0_8px_24px_-16px_rgba(25,25,25,0.12)]'
                        : 'border-[#191919]/10 bg-[#FAFAF8] hover:border-[#191919]/25'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-semibold text-sm text-[#191919] truncate">{p.title}</div>
                      <span
                        className={`text-[11px] font-mono tabular-nums font-bold ${
                          health.level === 'healthy'
                            ? 'text-emerald-700'
                            : health.level === 'at_risk'
                              ? 'text-[#9A7000]'
                              : 'text-red-700'
                        }`}
                      >
                        {health.score}/100
                      </span>
                    </div>
                    <div className="text-[11px] text-[#6B6B73] flex items-center justify-between tabular-nums">
                      <span>{p.clientName || PROJ_STATUS_FA[p.status]}</span>
                      <span>{formatCurrency(p.budget, p.currency)}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#191919]/10 overflow-hidden">
                      <div
                        className="h-full bg-[#C99400] transition-all"
                        style={{ width: `${Math.min(100, Math.max(0, p.progress))}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 space-y-4">
              {selectedProject && (
                <div className="p-5 rounded-2xl border border-[#191919]/10 bg-white space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-bold text-[#191919]">{selectedProject.title}</h2>
                      <div className="text-xs text-[#6B6B73] mt-0.5" dir="ltr">
                        UID: <span className="font-mono">{selectedProject.clientUid}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-[#4B4B52]">پیشرفت</span>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={selectedProject.progress}
                        onChange={(e) =>
                          void handleUpdateProgress(selectedProject.id, Number(e.target.value))
                        }
                        className="accent-[#191919] w-28"
                      />
                      <span className="font-bold tabular-nums w-10 text-end text-[#191919]">
                        {selectedProject.progress}٪
                      </span>
                    </div>
                  </div>

                  <form
                    onSubmit={handleAddTask}
                    className="flex flex-wrap gap-2 pt-3 border-t border-[#191919]/10"
                  >
                    <input
                      required
                      minLength={2}
                      placeholder="عنوان تسک جدید..."
                      value={taskTitle}
                      onChange={(e) => setTaskTitle(e.target.value)}
                      className={`flex-1 min-w-[200px] ${INPUT_CLASS}`}
                    />
                    <select
                      value={taskPriority}
                      onChange={(e) => setTaskPriority(e.target.value as TaskDoc['priority'])}
                      className={INPUT_CLASS}
                    >
                      <option value="low">کم</option>
                      <option value="medium">متوسط</option>
                      <option value="high">بالا</option>
                      <option value="urgent">فوری</option>
                    </select>
                    <button
                      type="submit"
                      className="min-h-[40px] px-5 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer hover:bg-[#2B2B30]"
                    >
                      افزودن
                    </button>
                  </form>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {TASK_COLS.map((col) => {
                      const items = tasks.filter((t) => t.status === col);
                      return (
                        <div
                          key={col}
                          className="p-3 rounded-xl border border-[#191919]/10 bg-[#FAFAF8] space-y-2 min-h-[160px]"
                        >
                          <div className="flex items-center justify-between text-[11px] font-semibold text-[#4B4B52] pb-1.5 border-b border-[#191919]/10">
                            <span>{TASK_COL_FA[col]}</span>
                            <span className="tabular-nums">{items.length}</span>
                          </div>
                          {items.map((task) => (
                            <div
                              key={task.id}
                              className="p-2.5 rounded-lg border border-[#191919]/10 bg-white space-y-2 text-xs"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className="font-medium leading-snug text-[#191919]">
                                  {task.title}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteTask(task.id)}
                                  aria-label="حذف تسک"
                                  className="text-[#6B6B73] hover:text-red-700 shrink-0 cursor-pointer"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                              <select
                                value={task.status}
                                onChange={(e) =>
                                  void handleMoveTask(task.id, e.target.value as TaskStatus)
                                }
                                className="w-full px-1.5 py-1 rounded border border-[#191919]/15 bg-[#FAFAF8] text-[11px] text-[#191919]"
                              >
                                {TASK_COLS.map((s) => (
                                  <option key={s} value={s}>
                                    {TASK_COL_FA[s]}
                                  </option>
                                ))}
                              </select>
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
}
