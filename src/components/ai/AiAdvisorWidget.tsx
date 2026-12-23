import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  RiArrowLeftUpLine,
  RiCalculatorLine,
  RiChat3Line,
  RiCloseLine,
  RiCustomerService2Fill,
  RiSendPlane2Fill,
} from 'react-icons/ri';
import { EDX_ASSETS } from '../../lib/assets';

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

const STARTERS = [
  'برای کسب‌وکار من طراحی سایت شرکتی بهتر است یا سامانه CRM؟',
  'سایت کلینیک پزشکی و نوبت‌دهی آنلاین چطور کار می‌کند؟',
  'فروشگاه اینترنتی اختصاصی حدوداً چقدر هزینه و زمان می‌برد؟',
];

/**
 * Choreographed Kinetic EDX Mark on White Embossed Architectural Button:
 * - Centered mathematical pivot at viewBox midpoint (56, 19) so X NEVER shifts out of box.
 * - When open: only the #FDCF35 X rests dead-center inside the white button as Close (×).
 * - On closing: X glides right (x: 0 -> 34.2) & shrinks to wordmark size while
 *   E's three horizontal bars appear sequentially (top -> mid -> bottom), then D glides in from left.
 */
const ChoreographedEdxMark: React.FC<{ open: boolean; reducedMotion: boolean }> = ({
  open,
  reducedMotion,
}) => {
  return (
    <span
      dir="ltr"
      aria-hidden="true"
      className={`inline-flex items-center justify-center select-none pointer-events-none shrink-0 transition-all duration-200 ${
        open ? 'w-[44px] h-[18px]' : 'w-[50px] h-[17px]'
      }`}
    >
      <svg
        viewBox="0 0 112 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        {/* E: 3 horizontal bars appearing strictly one by one */}
        <motion.g
          animate={{
            opacity: open ? 0 : 1,
            x: open ? -12 : 0,
          }}
          transition={{ duration: 0.18 }}
        >
          <motion.rect
            x="2"
            y="5"
            width="27"
            height="6.2"
            rx="1.2"
            fill="#12202B"
            initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
            animate={open ? { scaleX: 0, opacity: 0 } : { scaleX: 1, opacity: 1 }}
            transition={{
              duration: 0.22,
              delay: open ? 0 : 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ originX: '2px' }}
          />
          <motion.rect
            x="2"
            y="16"
            width="22"
            height="6.2"
            rx="1.2"
            fill="#0F5E72"
            initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
            animate={open ? { scaleX: 0, opacity: 0 } : { scaleX: 1, opacity: 1 }}
            transition={{
              duration: 0.22,
              delay: open ? 0.03 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ originX: '2px' }}
          />
          <motion.rect
            x="2"
            y="27"
            width="27"
            height="6.2"
            rx="1.2"
            fill="#12202B"
            initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
            animate={open ? { scaleX: 0, opacity: 0 } : { scaleX: 1, opacity: 1 }}
            transition={{
              duration: 0.22,
              delay: open ? 0.06 : 0.44,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ originX: '2px' }}
          />
        </motion.g>

        {/* D: Enters smoothly from the side after E's bars */}
        <motion.path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M36 5H51.5C61.2 5 67.5 10.6 67.5 19C67.5 27.4 61.2 33 51.5 33H36V5ZM42.8 11V27H51.1C56.8 27 60.4 23.8 60.4 19C60.4 14.2 56.8 11 51.1 11H42.8Z"
          fill="#12202B"
          initial={reducedMotion ? false : { x: -16, opacity: 0 }}
          animate={
            open
              ? { x: -12, opacity: 0, scale: 0.72 }
              : { x: 0, opacity: 1, scale: 1 }
          }
          transition={{
            type: 'spring',
            stiffness: 380,
            damping: 26,
            delay: open ? 0 : 0.58,
          }}
          style={{ originX: '52px', originY: '19px' }}
        />

        {/* X: Drawn around local (0,0) inside exact viewBox midpoint (56, 19) */}
        <g transform="translate(56, 19)">
          <motion.g
            initial={reducedMotion ? false : { x: 34.2, opacity: 0, scale: 0.35, rotate: -45 }}
            animate={
              open
                ? { x: 0, opacity: 1, scale: 1.38, rotate: 90 }
                : { x: 34.2, opacity: 1, scale: 1, rotate: 0 }
            }
            transition={{
              type: 'spring',
              stiffness: 350,
              damping: 23,
              delay: open ? 0.04 : 0.02,
            }}
            style={{ originX: '0px', originY: '0px' }}
          >
            <path
              d="M-16 -14 H-8 L0 -3.4 L8 -14 H16 L4.1 0 L16.6 14 H8.5 L0 3.3 L-8.5 14 H-16.6 L-4.1 0 Z"
              fill="#FDCF35"
              stroke="#12202B"
              strokeWidth={open ? 1.15 : 0.7}
              strokeLinejoin="round"
              paintOrder="stroke"
            />
          </motion.g>
        </g>
      </svg>
    </span>
  );
};

export const AiAdvisorWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const prefersReduced = useReducedMotion() ?? false;
  const [history, setHistory] = useState<ChatTurn[]>([
    {
      role: 'assistant',
      text: 'سلام! خوش آمدید. من راهنما و پشتیبان آنلاین استودیو EDX هستم؛ بفرمایید چه نوع وب‌سایت، فروشگاه یا سیستمی مدنظرتان است تا مسیر مناسب و حدود هزینه را بررسی کنیم.',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, open, loading]);

  const toggleOpen = () => {
    setOpen((prev) => !prev);
  };

  const closePanel = () => {
    setOpen(false);
  };

  const sendMessage = async (textOverride?: string) => {
    const clean = (textOverride ?? input).trim();
    if (clean.length < 2 || loading) return;

    const nextHistory: ChatTurn[] = [...history, { role: 'user', text: clean }];
    setHistory(nextHistory);
    if (!textOverride) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          history: nextHistory.slice(-6),
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      const reply =
        data.reply ||
        data.error ||
        'در حال حاضر پاسخ‌گویی برخط آماده نیست. می‌توانید نیاز پروژه را از فرم مشاوره تماس ثبت کنید.';
      setHistory((prev) => [...prev, { role: 'assistant', text: reply }]);
    } catch {
      setHistory((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'ارتباط با سرور موقتاً برقرار نشد. می‌توانید از صفحه تخمین هزینه یا فرم مشاوره رایگان استفاده کنید.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 start-5 z-40 flex flex-col items-start">
      {/* Dialog Panel with Studio Photo Header & Subtle Photo Backdrop Layer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="advisor-dialog"
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.9, y: 18 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.92, y: 14 }
            }
            transition={{
              type: 'spring',
              stiffness: 390,
              damping: 29,
              mass: 0.72,
            }}
            style={{ transformOrigin: 'bottom right' }}
            className="mb-3 w-[min(380px,calc(100vw-2.25rem))] border border-[#18212A]/18 bg-white shadow-[0_28px_72px_-16px_rgba(8,16,23,0.36)] overflow-hidden flex flex-col edx-cut-single-se rounded-es-[18px]"
            role="dialog"
            aria-label="گفت‌وگو با پشتیبانی آنلاین EDX"
          >
            {/* Header with Studio Photography Backdrop */}
            <div className="relative px-4 py-3.5 text-[#F6F8FA] flex items-center justify-between gap-3 border-b border-[#FFD43B]/35 overflow-hidden bg-[#0C1721]">
              <img
                src={EDX_ASSETS.edxLoungeStudio}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45 scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#0B151F]/92 via-[#10212E]/82 to-[#0F5E72]/72"
              />

              <div className="relative z-10 flex items-center gap-2.5 min-w-0">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#FFD43B] to-[#F2B200] text-[#0E1821] shadow-xs shrink-0">
                  <RiCustomerService2Fill className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold truncate">پشتیبانی و مشاوره آنلاین · EDX</div>
                  <div className="text-[11px] text-[#E2E8F0]/90 truncate">
                    راهنمای انتخاب مسیر، امکانات و حدود هزینه
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={closePanel}
                aria-label="بستن پشتیبانی آنلاین"
                className="relative z-10 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/12 text-[#F6F8FA] hover:bg-[#FFD43B] hover:text-[#12202B] transition-colors cursor-pointer"
              >
                <RiCloseLine className="h-4 w-4" />
              </button>
            </div>

            {/* Messages Body with Subtle Background Image Texture */}
            <div className="relative flex-1 overflow-hidden bg-[#F6F8FA]">
              <img
                src={EDX_ASSETS.edxBrandPostcard}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.07]"
              />
              <div className="relative z-10 p-4 space-y-3 max-h-[310px] overflow-y-auto">
                {history.map((turn, idx) => (
                  <motion.div
                    key={idx}
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex ${turn.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-6 ${
                        turn.role === 'user'
                          ? 'bg-[#0F5E72] text-white rounded-es-sm shadow-xs'
                          : 'bg-white/95 backdrop-blur-xs border border-[#18212A]/12 text-[#18212A] rounded-ee-sm shadow-2xs'
                      }`}
                    >
                      {turn.text}
                    </div>
                  </motion.div>
                ))}
                {loading && (
                  <div className="text-[11px] text-[#0F5E72] font-semibold px-1">
                    در حال آماده‌سازی پاسخ...
                  </div>
                )}
                <div ref={endRef} />
              </div>
            </div>

            {/* Starter Prompts */}
            {history.length <= 2 && (
              <div className="px-4 py-2.5 bg-white border-t border-[#18212A]/[0.08] flex flex-wrap gap-1.5">
                {STARTERS.map((q, idx) => (
                  <motion.button
                    key={q}
                    type="button"
                    initial={prefersReduced ? false : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + idx * 0.04 }}
                    onClick={() => void sendMessage(q)}
                    className="text-start text-[11px] px-2.5 py-1.5 rounded-lg border border-[#18212A]/12 bg-[#F6F8FA] hover:border-[#F2B200] hover:bg-[#FFFBEB] text-[#18212A] transition-colors cursor-pointer"
                  >
                    {q}
                  </motion.button>
                ))}
              </div>
            )}

            {/* Quick Handoff Strip */}
            <div className="px-4 py-2 bg-[#ECF1F5] border-t border-[#18212A]/[0.08] flex items-center justify-between text-[11px]">
              <Link
                to="/pricing"
                onClick={closePanel}
                className="inline-flex items-center gap-1 font-bold text-[#0F5E72] hover:text-[#18212A]"
              >
                <RiCalculatorLine className="h-3.5 w-3.5" />
                <span>هزینه تقریبی پروژه</span>
              </Link>
              <Link
                to="/contact"
                onClick={closePanel}
                className="inline-flex items-center gap-1 font-bold text-[#18212A] hover:text-[#0F5E72]"
              >
                <span>گفت‌وگو با کارشناس</span>
                <RiArrowLeftUpLine className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage();
              }}
              className="p-3 bg-white border-t border-[#18212A]/10 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="نیاز پروژه را کوتاه بنویسید..."
                className="flex-1 min-w-0 min-h-[40px] px-3.5 rounded-lg border border-[#18212A]/14 bg-[#F6F8FA] text-xs text-[#18212A] placeholder:text-[#64717D] focus:outline-none focus:border-[#0F5E72]"
              />
              <button
                type="submit"
                disabled={loading || input.trim().length < 2}
                aria-label="ارسال سوال"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#FFD43B] to-[#E6A200] text-[#18212A] hover:brightness-105 disabled:opacity-45 cursor-pointer shrink-0 shadow-xs"
              >
                <RiSendPlane2Fill className="h-4 w-4 rotate-180" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Raised White Architectural EDX Launcher Button with Sequential E -> D -> X Reveal & X-to-Close Morph */}
      <motion.div
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.92 }}
        animate={
          prefersReduced
            ? { opacity: 1 }
            : { opacity: 1, y: open ? 0 : [0, -3, 0], scale: 1 }
        }
        transition={{
          opacity: { duration: 0.25 },
          scale: { type: 'spring', stiffness: 360, damping: 26 },
          y: open
            ? { duration: 0.2 }
            : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <motion.button
          type="button"
          layout
          onClick={toggleOpen}
          whileHover={prefersReduced ? undefined : { y: -3, scale: 1.03 }}
          whileTap={prefersReduced ? undefined : { scale: 0.95, y: 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 26 }}
          aria-expanded={open}
          aria-label={open ? 'بستن پشتیبانی آنلاین EDX' : 'پشتیبانی و مشاوره آنلاین EDX'}
          className={`group relative inline-flex items-center justify-center bg-white border text-[#12202B] shadow-[0_14px_30px_-8px_rgba(14,25,36,0.28),0_3px_0_0_#D5DFE8] hover:border-[#FDCF35] hover:shadow-[0_16px_34px_-8px_rgba(253,207,53,0.42),0_3px_0_0_#FDCF35] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDCF35] ${
            open
              ? 'h-[44px] w-[44px] rounded-none rounded-ss-[14px] rounded-ee-[14px] border-[#FDCF35] shadow-[0_16px_32px_-8px_rgba(18,32,43,0.34),0_3px_0_0_#FDCF35]'
              : 'h-[44px] px-3.5 rounded-none rounded-ss-[16px] rounded-ee-[16px] border-[#18212A]/22'
          }`}
        >
          {/* Crisp #FDCF35 architectural top highlight bar */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 top-0 h-[2.5px] bg-[#FDCF35]"
          />

          <span className={`relative z-10 inline-flex items-center justify-center ${open ? 'gap-0' : 'gap-2'}`}>
            <ChoreographedEdxMark open={open} reducedMotion={prefersReduced} />
            {!open && (
              <>
                <span className="h-3.5 w-px bg-[#18212A]/16" aria-hidden="true" />
                <RiChat3Line className="h-[15px] w-[15px] text-[#0F5E72] transition-colors group-hover:text-[#FDCF35]" />
              </>
            )}
          </span>
        </motion.button>
      </motion.div>
    </div>
  );
};
