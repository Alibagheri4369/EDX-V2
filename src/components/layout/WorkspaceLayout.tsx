import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  FolderKanban,
  LayoutDashboard,
  LifeBuoy,
  Lock,
  LogOut,
  Menu,
  Settings2,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EdxLogo } from '../brand/EdxLogo';

interface WorkspaceLayoutProps {
  title: string | { fa: string; en?: string; de?: string };
  requireAdmin?: boolean;
  children: React.ReactNode;
}

const ROLE_LABELS: Record<string, string> = {
  super_admin: 'مدیر ارشد',
  admin: 'مدیر سیستم',
  client: 'مشتری',
  guest: 'مهمان',
};

export default function WorkspaceLayout({
  title,
  requireAdmin = false,
  children,
}: WorkspaceLayoutProps) {
  const { user, authReady, isAdmin, role, logout } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const pageTitle = typeof title === 'string' ? title : title.fa;

  const navItems = [
    ...(isAdmin
      ? [
          { to: '/app/crm', icon: Users, label: 'CRM و فروش' },
          { to: '/app/projects', icon: FolderKanban, label: 'عملیات پروژه' },
          { to: '/app/finance', icon: Wallet, label: 'مالی و سودآوری' },
        ]
      : []),
    { to: '/portal', icon: LayoutDashboard, label: 'پورتال مشتری' },
    { to: '/app/support', icon: LifeBuoy, label: 'پشتیبانی و دانشنامه' },
    ...(isAdmin ? [{ to: '/admin', icon: Settings2, label: 'مدیریت سیستم و CMS' }] : []),
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAF8] text-[#6B6B73] text-sm">
        در حال بررسی نشست کاربری...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAF8] px-4">
        <div className="edx-glass-panel max-w-md w-full p-8 rounded-3xl text-center space-y-5">
          <Lock className="w-10 h-10 mx-auto text-[#C99400]" />
          <h1 className="text-xl font-bold text-[#191919]">نیاز به ورود به حساب کاربری</h1>
          <p className="text-sm text-[#6B6B73] leading-7">
            برای دسترسی به پورتال مشتری یا فضای کاری تیم EDX، لطفاً وارد حساب خود شوید.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link
              to="/login"
              className="min-h-[44px] inline-flex items-center px-6 py-2.5 rounded-full bg-[#191919] hover:bg-[#2B2B30] text-white font-bold text-sm transition-colors"
            >
              ورود
            </Link>
            <Link
              to="/"
              className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-full border border-[#191919]/15 text-sm text-[#191919] hover:border-[#191919]/40 transition-colors"
            >
              صفحه اصلی
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (requireAdmin && !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAF8] px-4">
        <div className="edx-glass-panel max-w-md w-full p-8 rounded-3xl text-center space-y-5">
          <Lock className="w-10 h-10 mx-auto text-red-600" />
          <h1 className="text-xl font-bold text-[#191919]">عدم دسترسی به این بخش</h1>
          <p className="text-sm text-[#6B6B73] leading-7">
            این ماژول صرفاً برای مدیران تأییدشده تیم EDX قابل دسترسی است. می‌توانید پروژه‌ها، فاکتورها و تیکت‌های خود را در پورتال مشتری پیگیری کنید.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link
              to="/portal"
              className="min-h-[44px] inline-flex items-center px-6 py-2.5 rounded-full bg-[#191919] hover:bg-[#2B2B30] text-white font-bold text-sm transition-colors"
            >
              رفتن به پورتال مشتری
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="min-h-[44px] px-5 py-2.5 rounded-full border border-[#191919]/15 text-sm text-[#191919] hover:border-red-500/60 cursor-pointer"
            >
              خروج
            </button>
          </div>
        </div>
      </div>
    );
  }

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-e border-[#191919]/[0.09]">
      <div className="h-16 px-5 flex items-center justify-between border-b border-[#191919]/[0.08]">
        <Link to="/" className="flex items-center gap-2.5">
          <EdxLogo size="sm" />
          <span className="font-bold text-sm text-[#2D2824]">فضای کاری EDX</span>
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6B6B73] hover:text-[#191919] cursor-pointer"
          aria-label="بستن منو"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="منوی فضای کاری">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setDrawerOpen(false)}
              className={`flex min-h-[44px] items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? 'bg-[#FFC400]/20 text-[#191919] font-bold border border-[#FFC400]/50'
                  : 'text-[#4B4B52] hover:text-[#191919] hover:bg-[#F3F2EE] border border-transparent'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#9A7000]' : 'text-[#6B6B73]'}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#191919]/[0.08] space-y-3">
        <div className="text-xs">
          <div className="font-semibold text-[#191919] truncate">{user.displayName || user.email}</div>
          <div className="text-[#6B6B73] mt-0.5 truncate">{ROLE_LABELS[role] || role}</div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/"
            className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-1.5 py-2 rounded-xl border border-[#191919]/14 text-xs font-medium text-[#4B4B52] hover:text-[#191919] hover:border-[#191919]/35 transition-colors"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>سایت</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-1.5 py-2 rounded-xl border border-[#191919]/14 text-xs font-medium text-[#4B4B52] hover:text-red-600 hover:border-red-400 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>خروج</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#FAFAF8] text-[#191919]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">{sidebarContent}</aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-72 max-w-[85vw] h-full">{sidebarContent}</div>
          <div
            className="flex-1 bg-[#191919]/40 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 px-4 sm:px-6 border-b border-[#191919]/[0.08] bg-white/90 backdrop-blur-xl sticky top-0 z-30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#191919]/14 text-[#191919] cursor-pointer"
              aria-label="باز کردن منو"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="text-[11px] text-[#6B6B73]">فضای کاری EDX / {pageTitle}</div>
              <h1 className="text-base sm:text-lg font-bold truncate text-[#191919]">{pageTitle}</h1>
            </div>
          </div>

          <div className="text-[11px] font-semibold text-[#191919] px-3 py-1 rounded-full border border-[#FFC400]/60 bg-[#FFC400]/18 shrink-0">
            واحد مالی: تومان
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
