import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Lock, ShieldCheck, UserCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EdxLogo } from '../components/brand/EdxLogo';
import { EDX_ASSETS } from '../lib/assets';

export default function LoginPage() {
  const { user, authReady, isAdmin, loginWithGoogle } = useApp();
  const navigate = useNavigate();
  const [signingIn, setSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authReady && user) {
      navigate(isAdmin ? '/app/crm' : '/portal', { replace: true });
    }
  }, [authReady, user, isAdmin, navigate]);

  const handleGoogleSignIn = async () => {
    setError(null);
    setSigningIn(true);
    try {
      await loginWithGoogle();
    } catch {
      setError('ورود با حساب گوگل لغو شد یا با خطا مواجه شد. لطفاً دوباره تلاش کنید.');
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div className="relative min-h-screen pt-28 pb-16 bg-[#F7FAFC] text-[#18212A] overflow-hidden flex items-center">
      {/* Full-bleed daylight studio backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={EDX_ASSETS.heroContactTopic}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#FFFFFF]/92 via-[#F7FAFC]/82 to-[#E8F1F5]/55" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1260px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Bright Studio Editorial Side */}
        <div className="hidden lg:block lg:col-span-6 space-y-5">
          <div className="flex items-center gap-2.5 text-xs font-extrabold text-[#0F5E72]">
            <span className="h-[2px] w-7 rounded-full bg-[#0F5E72]" aria-hidden="true" />
            <span>دسترسی اختصاصی مشتری و تیم</span>
          </div>
          <h2 className="text-4xl font-extrabold text-[#18212A] leading-snug">
            مدیریت شفاف پروژه‌ها، تأییدیه‌ها و فاکتورها در یک محیط یکپارچه.
          </h2>
          <p className="text-base text-[#43505C] leading-8 max-w-lg">
            کنترل دسترسی مبتنی بر نقش — مشتریان فقط اطلاعات، سفارش‌ها و سوابق اختصاصی خودشان را مشاهده می‌کنند.
          </p>
        </div>

        {/* Auth Panel */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div className="bg-white/95 backdrop-blur-xl border border-[#18212A]/12 shadow-[0_24px_60px_-20px_rgba(16,32,46,0.18)] w-full max-w-md rounded-3xl p-8 sm:p-10 space-y-7">
          <div className="space-y-3">
            <EdxLogo />
            <h1 className="text-2xl font-extrabold text-[#18212A] pt-2">ورود به پورتال و پنل EDX</h1>
            <p className="text-sm text-[#43505C] leading-8">
              دسترسی امن به پیگیری پروژه‌ها، تأیید بصری طراحی‌ها، فاکتورها و تیکت پشتیبانی.
            </p>
          </div>

          <div className="space-y-3 text-xs text-[#43505C] py-5 border-y border-[#18212A]/10 leading-6">
            <div className="flex items-start gap-2.5">
              <UserCircle2 className="w-4 h-4 text-[#0F5E72] shrink-0 mt-0.5" />
              <span>مشتریان: دسترسی اختصاصی به پروژه‌ها، پیش‌فاکتورها و تیکت‌های خود.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#0F5E72] shrink-0 mt-0.5" />
              <span>تیم مدیریت: دسترسی تأییدشده به CRM، مالی و CMS پس از احراز هویت.</span>
            </div>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl border border-red-300 bg-red-50 text-xs text-red-700 leading-6">
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={signingIn}
            className="w-full min-h-[48px] py-3 px-5 rounded-full bg-gradient-to-l from-[#FFD43B] to-[#E6A200] hover:brightness-105 text-[#18212A] font-extrabold text-sm flex items-center justify-center gap-2.5 transition-all shadow-xs disabled:opacity-60 cursor-pointer"
          >
            <Lock className="w-4 h-4 text-[#18212A]" />
            <span>{signingIn ? 'در حال اتصال...' : 'ورود با حساب گوگل'}</span>
          </button>

          <Link
            to="/"
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-[#64717D] hover:text-[#0F5E72] transition-colors"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>بازگشت به صفحه اصلی</span>
          </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
