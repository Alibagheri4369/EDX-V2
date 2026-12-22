import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronUp,
  Copy,
  Info,
  Lightbulb,
  Minus,
  Plus,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';
import { useApp } from '../context/AppContext';
import { pickText, UI_COPY } from '../i18n/translations';
import { PageLandingHero } from '../components/ui/PageLandingHero';
import { EDX_ASSETS } from '../lib/assets';
import {
  calculateProjectEstimate,
  DEFAULT_PRICING_CONFIG,
  formatToman,
  generateTrackingCode,
  getCostShareBreakdown,
  getPricingAdvisories,
  type PricingCalculationResult,
  type PricingOption,
} from '../utils/pricingEngine';

type WizardStepId = 0 | 1 | 2 | 3 | 4 | 5;

const STEP_META: Array<{
  id: WizardStepId;
  short: string;
  title: string;
  subtitle: string;
}> = [
  {
    id: 0,
    short: 'معماری',
    title: 'نوع پروژه و معماری',
    subtitle: 'نوع راهکار، عمق مهندسی و سطح طراحی رابط کاربری را انتخاب کنید.',
  },
  {
    id: 1,
    short: 'مقیاس',
    title: 'صفحات و چندزبانه‌سازی',
    subtitle: 'تعداد تقریبی صفحات و زبان‌های مورد نیاز (RTL/LTR) را تنظیم کنید.',
  },
  {
    id: 2,
    short: 'UI / CMS',
    title: 'UI/UX و مدیریت محتوا',
    subtitle: 'تحویل‌های طراحی تجربه کاربری و ساختار مدیریت محتوای سایت.',
  },
  {
    id: 3,
    short: 'ماژول‌ها',
    title: 'امکانات کاربردی و فروشگاه',
    subtitle: 'ماژول‌های تعاملی، حساب کاربری و امکانات فروشگاهی مورد نیاز کسب‌وکار.',
  },
  {
    id: 4,
    short: 'زیرساخت',
    title: 'CRM، هوش مصنوعی، سئو و زیرساخت',
    subtitle: 'سامانه‌های سازمانی، اتوماسیون سمت سرور، دیدپذیری در جست‌وجو و پشتیبانی.',
  },
  {
    id: 5,
    short: 'ثبت نهایی',
    title: 'ثبت محدوده و دریافت کد رهگیری',
    subtitle: 'مشخصات خود را ثبت کنید تا این برآورد مستقیم در CRM تیم EDX قرار گیرد.',
  },
];

const SHARE_META: Record<
  'base' | 'pages' | 'features' | 'languages',
  { color: string; label: string }
> = {
  base: { color: '#C88A00', label: 'پایه و طراحی' },
  pages: { color: '#36302B', label: 'صفحات' },
  features: { color: '#7D736A', label: 'ماژول‌ها' },
  languages: { color: '#FFC400', label: 'چندزبانه' },
};

const INPUT_CLASS =
  'w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#2D2824]/15 bg-white text-sm text-[#2D2824] placeholder:text-[#766D64]/70 focus:outline-none focus:border-[#B57D00] transition-colors';

const BASELINE_OPTIONS_JSON = JSON.stringify(DEFAULT_PRICING_CONFIG.options);
const BASELINE_DISCOUNTS_JSON = JSON.stringify(DEFAULT_PRICING_CONFIG.discountCodes);

const PRESET_DEFAULTS_BY_TYPE: Record<
  string,
  { pages: number; devMethod?: string; designLevel?: string; features: string[] }
> = {
  'pt-medical': { pages: 7, features: ['cms-basic', 'fn-booking', 'seo-tech'] },
  'pt-ecommerce': { pages: 10, features: ['cms-basic', 'ec-catalog', 'ec-gateway', 'seo-tech'] },
  'pt-realestate': { pages: 8, features: ['cms-basic', 'fn-search', 'seo-tech'] },
  'pt-legal': { pages: 6, features: ['cms-basic', 'fn-booking', 'seo-tech'] },
  'pt-tourism': { pages: 10, features: ['cms-basic', 'fn-booking', 'fn-search', 'seo-tech'] },
  'pt-construction': { pages: 7, features: ['cms-basic', 'seo-tech'] },
  'pt-personal': { pages: 5, devMethod: 'dm-customized', features: ['cms-basic', 'fn-contact', 'seo-tech'] },
  'pt-wordpress': { pages: 7, devMethod: 'dm-customized', features: ['cms-basic', 'seo-tech'] },
  'pt-ai': { pages: 5, features: ['cms-none', 'ai-chatbot', 'ai-n8n'] },
  'pt-seo': { pages: 5, devMethod: 'dm-customized', features: ['cms-none', 'seo-tech', 'seo-geo'] },
  'pt-google-ads': { pages: 3, devMethod: 'dm-customized', features: ['cms-none', 'fn-contact', 'seo-cwv'] },
  'pt-devops': { pages: 5, features: ['cms-none', 'inf-cloud'] },
  'pt-branding': { pages: 5, features: ['cms-none', 'ux-ui', 'ux-designsystem'] },
  'pt-crm': { pages: 10, devMethod: 'dm-full', features: ['cms-none', 'fn-auth', 'fn-rbac', 'crm-workflow'] },
  'pt-webapp': { pages: 12, devMethod: 'dm-full', features: ['cms-custom', 'fn-auth', 'fn-dashboard', 'fn-rbac'] },
};

export default function PricingPage() {
  const { pricingConfig, user } = useApp();
  const [searchParams] = useSearchParams();

  const initialProjectType = useMemo(() => {
    const typeParam = searchParams.get('type');
    if (
      typeParam &&
      pricingConfig.options.some((o) => o.step === 'project_type' && o.active && o.id === typeParam)
    ) {
      return typeParam;
    }
    return 'pt-corporate';
  }, [searchParams, pricingConfig.options]);

  const initialPreset = PRESET_DEFAULTS_BY_TYPE[initialProjectType];

  const [step, setStep] = useState<WizardStepId>(0);
  const [projectType, setProjectType] = useState<string>(initialProjectType);
  const [devMethod, setDevMethod] = useState<string>(initialPreset?.devMethod || 'dm-semi');
  const [designLevel, setDesignLevel] = useState<string>(initialPreset?.designLevel || 'dl-pro');
  const [pageCount, setPageCount] = useState<number>(initialPreset?.pages || 8);
  const [languagesCount, setLanguagesCount] = useState<number>(1);
  const [selectedFeatureIds, setSelectedFeatureIds] = useState<string[]>(
    initialPreset?.features || ['cms-basic', 'seo-tech']
  );
  const [discountInput, setDiscountInput] = useState<string>('');
  const [appliedDiscount, setAppliedDiscount] = useState<string>('');

  const [serverPayload, setServerPayload] = useState<{
    signature: string;
    result: PricingCalculationResult;
  } | null>(null);
  const [calculating, setCalculating] = useState<boolean>(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [summaryCopied, setSummaryCopied] = useState(false);

  // Brief submission state
  const [fullName, setFullName] = useState(user?.displayName || '');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [preferredChannel, setPreferredChannel] = useState('email');
  const [timeline, setTimeline] = useState('1-2 months');
  const [description, setDescription] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [trackingCode, setTrackingCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const applyProjectTypeWithPresets = (nextType: string) => {
    setProjectType(nextType);
    const preset = PRESET_DEFAULTS_BY_TYPE[nextType];
    if (preset) {
      setPageCount(preset.pages);
      if (preset.devMethod) setDevMethod(preset.devMethod);
      if (preset.designLevel) setDesignLevel(preset.designLevel);
      setSelectedFeatureIds(preset.features);
    }
  };

  useEffect(() => {
    const typeParam = searchParams.get('type');
    if (
      typeParam &&
      pricingConfig.options.some((o) => o.step === 'project_type' && o.active && o.id === typeParam)
    ) {
      applyProjectTypeWithPresets(typeParam);
    }
  }, [searchParams, pricingConfig.options]);

  useEffect(() => {
    if (user?.displayName && !fullName) setFullName(user.displayName);
    if (user?.email && !email) setEmail(user.email);
  }, [user, fullName, email]);

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileDrawerOpen]);

  // Detect whether Admin CMS customized pricing_config compared to the server baseline
  const isCustomCmsConfig = useMemo(() => {
    return (
      pricingConfig.pricePerExtraPageToman !== DEFAULT_PRICING_CONFIG.pricePerExtraPageToman ||
      pricingConfig.includedBasePages !== DEFAULT_PRICING_CONFIG.includedBasePages ||
      pricingConfig.pricePerExtraLanguagePercent !==
        DEFAULT_PRICING_CONFIG.pricePerExtraLanguagePercent ||
      JSON.stringify(pricingConfig.options) !== BASELINE_OPTIONS_JSON ||
      JSON.stringify(pricingConfig.discountCodes) !== BASELINE_DISCOUNTS_JSON
    );
  }, [pricingConfig]);

  const activeOptionsByStep = useMemo(() => {
    const map = new Map<PricingOption['step'], PricingOption[]>();
    for (const opt of pricingConfig.options) {
      if (!opt.active) continue;
      const list = map.get(opt.step) || [];
      list.push(opt);
      map.set(opt.step, list);
    }
    return map;
  }, [pricingConfig.options]);

  const inputSignature = useMemo(
    () =>
      JSON.stringify({
        projectType,
        devMethod,
        designLevel,
        pageCount,
        languagesCount,
        selectedFeatureIds: [...selectedFeatureIds].sort(),
        discountCode: appliedDiscount,
      }),
    [projectType, devMethod, designLevel, pageCount, languagesCount, selectedFeatureIds, appliedDiscount]
  );

  const localEstimate = useMemo(
    () =>
      calculateProjectEstimate(
        {
          projectType,
          devMethod,
          designLevel,
          pageCount,
          languagesCount,
          selectedFeatureIds,
          currency: 'TOMAN',
          discountCode: appliedDiscount || undefined,
        },
        pricingConfig
      ),
    [
      projectType,
      devMethod,
      designLevel,
      pageCount,
      languagesCount,
      selectedFeatureIds,
      appliedDiscount,
      pricingConfig,
    ]
  );

  // Sync strictly against server baseline without sending client overrideConfig
  useEffect(() => {
    if (isCustomCmsConfig) {
      setCalculating(false);
      return;
    }
    const controller = new AbortController();
    const sig = inputSignature;
    const timer = window.setTimeout(async () => {
      setCalculating(true);
      try {
        const res = await fetch('/api/pricing/calculate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            projectType,
            devMethod,
            designLevel,
            pageCount,
            languagesCount,
            selectedFeatureIds,
            discountCode: appliedDiscount || undefined,
          }),
        });
        if (res.ok) {
          const data = (await res.json()) as PricingCalculationResult;
          setServerPayload({ signature: sig, result: data });
        }
      } catch {
        // Keep instant pure-engine result if aborted or offline
      } finally {
        setCalculating(false);
      }
    }, 150);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [
    isCustomCmsConfig,
    inputSignature,
    projectType,
    devMethod,
    designLevel,
    pageCount,
    languagesCount,
    selectedFeatureIds,
    appliedDiscount,
  ]);

  const isServerVerified = Boolean(
    !isCustomCmsConfig && serverPayload && serverPayload.signature === inputSignature
  );

  const estimate = isServerVerified && serverPayload ? serverPayload.result : localEstimate;

  const advisories = useMemo(
    () => getPricingAdvisories({ projectType, selectedFeatureIds }),
    [projectType, selectedFeatureIds]
  );

  const costShares = useMemo(() => getCostShareBreakdown(estimate), [estimate]);

  const appliedDiscountRule = useMemo(() => {
    if (!estimate.discountApplied) return null;
    return (
      pricingConfig.discountCodes.find(
        (d) => d.active && d.code.toUpperCase() === estimate.discountApplied?.toUpperCase()
      ) || null
    );
  }, [estimate.discountApplied, pricingConfig.discountCodes]);

  const toggleMulti = (id: string) => {
    setSelectedFeatureIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectSingleInStep = (stepName: PricingOption['step'], id: string) => {
    const idsInStep = new Set((activeOptionsByStep.get(stepName) || []).map((o) => o.id));
    setSelectedFeatureIds((prev) => [...prev.filter((item) => !idsInStep.has(item)), id]);
  };

  const applyAdvisoryAction = (removeIds?: string[], addIds?: string[]) => {
    setSelectedFeatureIds((prev) => {
      const next = new Set(prev);
      removeIds?.forEach((id) => next.delete(id));
      addIds?.forEach((id) => next.add(id));
      return Array.from(next);
    });
  };

  const resetWizard = () => {
    setProjectType('pt-corporate');
    setDevMethod('dm-semi');
    setDesignLevel('dl-pro');
    setPageCount(8);
    setLanguagesCount(1);
    setSelectedFeatureIds(['cms-basic', 'seo-tech']);
    setDiscountInput('');
    setAppliedDiscount('');
    setStep(0);
    setTrackingCode(null);
    setSubmitError(null);
  };

  const handleApplyDiscount = () => {
    setAppliedDiscount(discountInput.trim().toUpperCase());
  };

  const handleRemoveDiscount = () => {
    setDiscountInput('');
    setAppliedDiscount('');
  };

  const handleCopySummary = async () => {
    const lines = [
      'برآورد اولیه پروژه EDX (تومان)',
      `بازه تخمینی: ${formatToman(estimate.estimatedMin)} تا ${formatToman(estimate.estimatedMax)}`,
      `زمان تخمینی: ${estimate.estimatedWeeksMin} تا ${estimate.estimatedWeeksMax} هفته`,
      `تعداد صفحات: ${pageCount} | تعداد زبان‌ها: ${languagesCount}`,
      ...estimate.breakdown.map((b) => `- ${b.labelFa}: ${formatToman(b.amount)}`),
      estimate.discountApplied
        ? `تخفیف (${estimate.discountApplied}): -${formatToman(estimate.discountAmount)}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setSummaryCopied(true);
      window.setTimeout(() => setSummaryCopied(false), 2000);
    } catch {
      // Clipboard may be restricted inside some frames
    }
  };

  const handleSubmitBrief = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (fullName.trim().length < 2) {
      setSubmitError('لطفاً نام و نام خانوادگی معتبر وارد کنید.');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setSubmitError('لطفاً یک ایمیل معتبر وارد کنید.');
      return;
    }
    if (!privacyConsent) {
      setSubmitError('تأیید حریم خصوصی و پردازش اطلاعات برای ثبت درخواست الزامی است.');
      return;
    }

    setSubmitting(true);
    const code = generateTrackingCode('EDX');
    const cleanEmail = email.trim().toLowerCase();
    const ownerField = user ? { ownerUid: user.uid } : {};

    try {
      const requestPayload = {
        trackingCode: code,
        fullName: fullName.trim().slice(0, 120),
        ...(businessName.trim() ? { businessName: businessName.trim().slice(0, 140) } : {}),
        email: cleanEmail,
        ...(phone.trim() ? { phone: phone.trim().slice(0, 40) } : {}),
        ...(country.trim() ? { country: country.trim().slice(0, 80) } : {}),
        preferredChannel,
        ...(description.trim() ? { description: description.trim().slice(0, 3000) } : {}),
        timeline,
        projectType,
        devMethod,
        designLevel,
        pageCount,
        languagesCount,
        selectedFeatureIds,
        currency: 'TOMAN',
        estimatedMin: estimate.estimatedMin,
        estimatedMax: estimate.estimatedMax,
        estimatedWeeksMin: estimate.estimatedWeeksMin,
        estimatedWeeksMax: estimate.estimatedWeeksMax,
        status: 'new',
        privacyConsent: true,
        ...ownerField,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      const leadPayload = {
        fullName: fullName.trim().slice(0, 120),
        ...(businessName.trim() ? { businessName: businessName.trim().slice(0, 140) } : {}),
        email: cleanEmail,
        ...(phone.trim() ? { phone: phone.trim().slice(0, 40) } : {}),
        ...(country.trim() ? { country: country.trim().slice(0, 80) } : {}),
        preferredChannel,
        source: 'pricing_wizard',
        service: projectType,
        budget: `${formatToman(estimate.estimatedMin)} - ${formatToman(estimate.estimatedMax)}`.slice(
          0,
          80
        ),
        ...(description.trim() ? { message: description.trim().slice(0, 3000) } : {}),
        status: 'new',
        priority: estimate.requiresExpertReview ? 'high' : 'medium',
        trackingCode: code,
        estimatedMin: estimate.estimatedMin,
        estimatedMax: estimate.estimatedMax,
        currency: 'TOMAN',
        ...ownerField,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await addDoc(collection(db, 'pricing_requests'), requestPayload);
      await addDoc(collection(db, 'leads'), leadPayload);

      setTrackingCode(code);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'pricing_requests');
      } catch {
        setSubmitError(
          'ثبت درخواست با خطا مواجه شد. لطفاً دوباره تلاش کنید یا از صفحه تماس اقدام کنید.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const copyTrackingCode = async () => {
    if (!trackingCode) return;
    try {
      await navigator.clipboard.writeText(trackingCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be restricted
    }
  };

  const renderOptionGrid = (
    stepName: PricingOption['step'],
    mode: 'single-core' | 'single-feature' | 'multi',
    selectedValue?: string,
    onSelectCore?: (id: string) => void
  ) => {
    const items = activeOptionsByStep.get(stepName) || [];
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {items.map((opt) => {
          const isSelected =
            mode === 'single-core'
              ? selectedValue === opt.id
              : selectedFeatureIds.includes(opt.id);

          const priceDisplay =
            opt.priceToman > 0
              ? `+${formatToman(opt.priceToman)}`
              : opt.multiplier
                ? `×${opt.multiplier}`
                : 'شامل پایه';

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                if (mode === 'single-core' && onSelectCore) onSelectCore(opt.id);
                else if (mode === 'single-feature') selectSingleInStep(stepName, opt.id);
                else toggleMulti(opt.id);
              }}
              aria-pressed={isSelected}
              className={`group relative min-h-[60px] text-start p-4 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                isSelected
                  ? 'border-[#B57D00] bg-[#FFC400]/[0.15] shadow-[inset_0_1px_0_rgba(255,196,0,0.28)]'
                  : 'border-[#2D2824]/12 bg-white hover:border-[#2D2824]/28 hover:bg-[#FAF8F4]'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-4 w-4 shrink-0 border flex items-center justify-center transition-colors ${
                      mode === 'multi' ? 'rounded-[4px]' : 'rounded-full'
                    } ${
                      isSelected
                        ? 'bg-[#36302B] border-[#36302B] text-[#FFD633]'
                        : 'border-[#2D2824]/25 group-hover:border-[#2D2824]'
                    }`}
                  >
                    {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                  </span>
                  <span className="text-sm font-semibold text-[#2D2824] leading-snug">
                    {opt.labelFa}
                  </span>
                </div>
                <div className="mt-1.5 ps-6 flex flex-wrap items-center gap-2 text-xs text-[#766D64] tabular-nums">
                  <span className={isSelected ? 'text-[#B57D00] font-bold' : ''}>
                    {priceDisplay}
                  </span>
                  {opt.weeksDelta > 0 && <span>· +{opt.weeksDelta} هفته</span>}
                  {opt.requiresExpertReview && (
                    <span className="text-[#B57D00] font-semibold">· بررسی فنی</span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    );
  };

  const renderEstimateBody = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-[#766D64]">هزینه تقریبی پروژه (تومان)</span>
        <span
          className={`text-[11px] font-semibold ${
            calculating
              ? 'text-[#B57D00]'
              : isCustomCmsConfig
                ? 'text-[#B57D00]'
                : isServerVerified
                  ? 'text-emerald-700'
                  : 'text-[#766D64]'
          }`}
        >
          {calculating
            ? 'در حال محاسبه...'
            : isCustomCmsConfig
              ? 'نرخ پنل مدیریت'
              : isServerVerified
                ? 'محاسبه آنلاین'
                : 'محاسبه زنده'}
        </span>
      </div>

      {/* Main Toman Range */}
      <div>
        <div className="text-2xl sm:text-[1.7rem] font-extrabold text-[#2D2824] tabular-nums leading-tight">
          {formatToman(estimate.estimatedMin)}
        </div>
        <div className="text-xs text-[#534B44] mt-1 tabular-nums flex flex-wrap items-center gap-1.5">
          <span>تا سقف تقریبی</span>
          <span className="font-bold text-[#B57D00]">{formatToman(estimate.estimatedMax)}</span>
        </div>
      </div>

      {/* Visual Cost-Share Stacked Bar */}
      {costShares.length > 0 && (
        <div className="space-y-2">
          <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#F4EFE6] border border-[#2D2824]/10">
            {costShares.map((seg) => (
              <div
                key={seg.key}
                style={{ width: `${seg.percent}%`, backgroundColor: SHARE_META[seg.key].color }}
                title={`${SHARE_META[seg.key].label}: ${seg.percent}%`}
                className="h-full transition-all duration-300"
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[#534B44] tabular-nums">
            {costShares.map((seg) => (
              <span key={seg.key} className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: SHARE_META[seg.key].color }}
                />
                <span>
                  {SHARE_META[seg.key].label} {seg.percent}٪
                </span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Timeline */}
      <div className="flex items-center justify-between py-3 border-y border-[#2D2824]/10 text-xs">
        <span className="text-[#534B44]">زمان تقریبی اجرا</span>
        <span className="font-bold text-[#2D2824] tabular-nums">
          {estimate.estimatedWeeksMin} تا {estimate.estimatedWeeksMax} هفته
        </span>
      </div>

      {/* Expert Review Notice */}
      {estimate.requiresExpertReview && (
        <div className="p-3.5 rounded-xl border border-[#C88A00]/40 bg-[#FFC400]/[0.14] text-xs text-[#2D2824] flex items-start gap-2.5 leading-6">
          <Sparkles className="w-4 h-4 text-[#B57D00] shrink-0 mt-0.5" />
          <span>
            به‌دلیل مقیاس یا ماژول‌های تخصصی، قیمت نهایی نیازمند جلسه بررسی فنی تیم EDX است.
          </span>
        </div>
      )}

      {/* Itemized Ledger */}
      <div className="space-y-2.5 max-h-52 overflow-y-auto pe-1">
        {estimate.breakdown.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-2 text-xs">
            <span className="text-[#534B44] truncate">{item.labelFa}</span>
            <span className="font-semibold text-[#2D2824] tabular-nums shrink-0">
              {formatToman(item.amount)}
            </span>
          </div>
        ))}
        {estimate.discountAmount > 0 && (
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-emerald-700">
            <span>تخفیف ({estimate.discountApplied})</span>
            <span className="tabular-nums">−{formatToman(estimate.discountAmount)}</span>
          </div>
        )}
      </div>

      {/* Discount Code Box */}
      <div className="pt-3 border-t border-[#2D2824]/10 space-y-2">
        <div className="flex items-center gap-1.5 text-[11px] text-[#534B44]">
          <Tag className="w-3.5 h-3.5 text-[#B57D00]" />
          <span>کد تخفیف (مثال: EDXWELCOME)</span>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={discountInput}
            onChange={(e) => setDiscountInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleApplyDiscount();
              }
            }}
            dir="ltr"
            placeholder="EDXWELCOME"
            className="flex-1 min-w-0 min-h-[40px] px-3 py-2 rounded-xl border border-[#2D2824]/15 bg-[#FAF8F4] text-xs font-mono text-[#2D2824] placeholder:text-[#766D64]/60 focus:outline-none focus:border-[#B57D00]"
          />
          <button
            type="button"
            onClick={handleApplyDiscount}
            className="min-h-[40px] px-4 py-2 rounded-xl border border-[#2D2824]/15 bg-[#F4EFE6] text-xs font-bold text-[#2D2824] hover:bg-[#36302B] hover:text-white transition-colors cursor-pointer"
          >
            اعمال
          </button>
        </div>

        {estimate.discountApplied && appliedDiscountRule && (
          <div className="flex items-center justify-between px-3 py-2 rounded-xl border border-emerald-600/30 bg-emerald-50 text-[11px] text-emerald-800">
            <span>
              کد {estimate.discountApplied} ({appliedDiscountRule.percent}٪) اعمال شد.
            </span>
            <button
              type="button"
              onClick={handleRemoveDiscount}
              aria-label="حذف کد تخفیف"
              className="p-0.5 hover:opacity-75 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {appliedDiscount && !estimate.discountApplied && (
          <div className="text-[11px] text-red-700 flex items-center justify-between">
            <span>کد تخفیف واردشده نامعتبر یا غیرفعال است.</span>
            <button type="button" onClick={handleRemoveDiscount} className="underline cursor-pointer">
              پاک‌کردن
            </button>
          </div>
        )}
      </div>

      {/* Primary CTA */}
      {step < 5 && (
        <button
          type="button"
          onClick={() => {
            setMobileDrawerOpen(false);
            setStep(5);
          }}
          className="w-full min-h-[46px] py-2.5 px-4 rounded-full bg-gradient-to-l from-[#FFD633] to-[#F5B000] hover:brightness-105 text-[#2D2824] font-extrabold text-sm transition-all shadow-xs cursor-pointer"
        >
          ثبت برآورد و دریافت کد رهگیری
        </button>
      )}

      <div className="flex items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={handleCopySummary}
          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#534B44] hover:text-[#2D2824] cursor-pointer"
        >
          {summaryCopied ? (
            <Check className="w-3.5 h-3.5 text-emerald-700" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
          <span>{summaryCopied ? 'کپی شد' : 'کپی خلاصه'}</span>
        </button>
        <button
          type="button"
          onClick={resetWizard}
          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#534B44] hover:text-[#2D2824] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>بازنشانی</span>
        </button>
      </div>

      <div className="flex items-start gap-2 text-[11px] text-[#766D64] leading-6 pt-3 border-t border-[#2D2824]/10">
        <Info className="w-3.5 h-3.5 shrink-0 mt-1 text-[#B57D00]" />
        <span>{pickText(UI_COPY.common.estimateDisclaimer, 'fa')}</span>
      </div>
    </div>
  );

  return (
    <div className="bg-[#FAF8F4] text-[#2D2824]">
      <PageLandingHero
        kicker="محاسبه‌گر شفاف بودجه و زمان"
        title="هزینه تقریبی پروژه خود را محاسبه کنید"
        subtitle="مقادیر پایه متناسب با تمام خدمات طراحی سایت، فروشگاه، سئو، گوگل ادز، CRM و هوش مصنوعی به تومان محاسبه می‌شوند. این عدد یک برآورد تقریبی پیش از بررسی نهایی تیم مهندسی است."
        image={EDX_ASSETS.heroLandingPricing}
        imageAlt="محاسبه آنلاین بودجه و زمان پروژه در EDX"
        scrollTargetId="pricing-calculator"
        scrollLabel="شروع محاسبه گام‌به‌گام"
        sideContent={
          <div className="rounded-3xl border border-[#2D2824]/12 bg-white/90 backdrop-blur-xl p-6 shadow-[0_24px_60px_-20px_rgba(45,40,36,0.18)] space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#2D2824]/10">
              <span className="text-xs font-extrabold text-[#B57D00]">استاندارد برآورد آنلاین</span>
              <span className="text-xs font-extrabold text-[#2D2824]">تومان (TOMAN)</span>
            </div>
            <p className="text-xs leading-6 text-[#534B44]">
              در ۶ گام سریع نوع سایت یا سامانه، زبان‌ها، ماژول‌ها و زمان تحویل را مشخص کنید تا بازه هزینه واقعی به تفکیک ماژول برایتان نمایش داده شود.
            </p>
            <div className="grid grid-cols-2 gap-2.5 text-xs font-bold text-[#2D2824]">
              <div className="rounded-xl bg-[#FAF8F4] border border-[#2D2824]/10 px-3 py-2.5">شفافیت کامل ردیف‌ها</div>
              <div className="rounded-xl bg-[#FAF8F4] border border-[#2D2824]/10 px-3 py-2.5">بدون هزینه پنهان</div>
            </div>
          </div>
        }
      />

      <div id="pricing-calculator" className="pt-14 pb-16 lg:pb-24 px-5 sm:px-8 lg:px-10 max-w-[1380px] mx-auto">

      {/* Horizontal Step Rail */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-8">
        {STEP_META.map((s) => {
          const isCurrent = step === s.id;
          const isPast = step > s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setStep(s.id)}
              className={`relative min-h-[60px] text-start px-3.5 py-3 rounded-xl border transition-all cursor-pointer ${
                isCurrent
                  ? 'border-[#36302B] bg-[#36302B] text-[#FAF8F4]'
                  : 'border-[#2D2824]/10 bg-white text-[#534B44] hover:border-[#B57D00]/40 hover:text-[#2D2824]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`font-mono text-[11px] font-bold tabular-nums ${
                    isCurrent ? 'text-[#FFC400]' : isPast ? 'text-[#B57D00]' : 'text-[#766D64]'
                  }`}
                >
                  {String(s.id + 1).padStart(2, '0')}
                </span>
                {isPast && <Check className="w-3.5 h-3.5 text-[#B57D00]" />}
              </div>
              <div className="mt-1 text-xs font-semibold truncate">{s.short}</div>
            </button>
          );
        })}
      </div>

      {/* Smart Dependency Advisories */}
      {advisories.length > 0 && !trackingCode && (
        <div className="mb-6 space-y-2.5">
          {advisories.map((adv) => (
            <div
              key={adv.id}
              className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border text-xs leading-6 ${
                adv.severity === 'warn'
                  ? 'border-[#C88A00]/45 bg-[#FFC400]/[0.14] text-[#2D2824]'
                  : 'border-[#2D2824]/12 bg-white text-[#2D2824]'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {adv.severity === 'warn' ? (
                  <AlertTriangle className="w-4 h-4 text-[#B57D00] shrink-0 mt-0.5" />
                ) : (
                  <Lightbulb className="w-4 h-4 text-[#B57D00] shrink-0 mt-0.5" />
                )}
                <span>{adv.messageFa}</span>
              </div>
              {adv.actionLabelFa && (
                <button
                  type="button"
                  onClick={() => applyAdvisoryAction(adv.removeIds, adv.addIds)}
                  className="shrink-0 self-start sm:self-auto min-h-[36px] px-4 py-1.5 rounded-full bg-[#36302B] text-[#FAF8F4] text-[11px] font-bold hover:bg-[#463E37] transition-colors cursor-pointer"
                >
                  {adv.actionLabelFa}
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Wizard Column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="edx-glass-panel rounded-3xl p-6 sm:p-8">
            <div className="pb-6 mb-6 border-b border-[#2D2824]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold text-[#2D2824]">{STEP_META[step].title}</h2>
                <p className="text-sm text-[#534B44] mt-1 leading-7">{STEP_META[step].subtitle}</p>
              </div>
              <span className="font-mono text-xs text-[#B57D00] font-bold shrink-0 tabular-nums" dir="ltr">
                {String(step + 1).padStart(2, '0')} / 06
              </span>
            </div>

            {step === 0 && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xs font-bold text-[#B57D00] mb-3">۱. نوع پروژه و خدمت</h3>
                  {renderOptionGrid('project_type', 'single-core', projectType, applyProjectTypeWithPresets)}
                </div>

                <div>
                  <h3 className="text-xs font-bold text-[#B57D00] mb-3">۲. روش توسعه و معماری</h3>
                  {renderOptionGrid('dev_method', 'single-core', devMethod, setDevMethod)}
                </div>

                <div>
                  <h3 className="text-xs font-bold text-[#B57D00] mb-3">۳. سطح طراحی رابط کاربری</h3>
                  {renderOptionGrid('design_level', 'single-core', designLevel, setDesignLevel)}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-8">
                {/* Page Count Control */}
                <div className="p-5 rounded-2xl border border-[#2D2824]/10 bg-[#F4EFE6]/75 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-bold text-[#2D2824]">تعداد صفحات تخمینی</div>
                      <div className="text-xs text-[#534B44] mt-1 tabular-nums">
                        {pricingConfig.includedBasePages} صفحه پایه شامل قیمت است. هر صفحه اضافه:{' '}
                        {formatToman(pricingConfig.pricePerExtraPageToman)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="کاهش تعداد صفحات"
                        onClick={() => setPageCount((p) => Math.max(1, p - 1))}
                        className="w-11 h-11 rounded-xl border border-[#2D2824]/15 bg-white flex items-center justify-center text-[#2D2824] hover:border-[#2D2824] cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <input
                        type="number"
                        min={1}
                        max={200}
                        aria-label="تعداد صفحات"
                        value={pageCount}
                        onChange={(e) =>
                          setPageCount(Math.max(1, Math.min(200, Number(e.target.value) || 1)))
                        }
                        className="w-20 h-11 text-center font-bold text-sm rounded-xl border border-[#2D2824]/15 bg-white text-[#2D2824] tabular-nums"
                      />
                      <button
                        type="button"
                        aria-label="افزایش تعداد صفحات"
                        onClick={() => setPageCount((p) => Math.min(200, p + 1))}
                        className="w-11 h-11 rounded-xl border border-[#2D2824]/15 bg-white flex items-center justify-center text-[#2D2824] hover:border-[#2D2824] cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={60}
                    aria-label="اسلایدر تعداد صفحات"
                    value={Math.min(60, pageCount)}
                    onChange={(e) => setPageCount(Number(e.target.value))}
                    className="w-full accent-[#B57D00]"
                  />
                  <div className="flex flex-wrap gap-2">
                    {[1, 5, 8, 12, 20, 35, 50].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setPageCount(preset)}
                        className={`min-h-[36px] px-3.5 py-1 rounded-full text-xs font-mono border cursor-pointer transition-colors tabular-nums ${
                          pageCount === preset
                            ? 'bg-[#36302B] border-[#36302B] text-[#FAF8F4] font-bold'
                            : 'border-[#2D2824]/12 bg-white text-[#534B44] hover:text-[#2D2824]'
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Multi-Language Stepper */}
                <div className="p-5 rounded-2xl border border-[#2D2824]/10 bg-[#F4EFE6]/75 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-bold text-[#2D2824]">تعداد زبان‌های وب‌سایت</div>
                      <div className="text-xs text-[#534B44] mt-1 tabular-nums">
                        هر زبان اضافه (پشتیبانی کامل RTL/LTR): +{pricingConfig.pricePerExtraLanguagePercent}٪ روی جمع پروژه
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="کاهش تعداد زبان‌ها"
                        onClick={() => setLanguagesCount((l) => Math.max(1, l - 1))}
                        className="w-11 h-11 rounded-xl border border-[#2D2824]/15 bg-white flex items-center justify-center text-[#2D2824] hover:border-[#2D2824] cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 h-11 inline-flex items-center justify-center font-bold text-sm rounded-xl border border-[#2D2824]/15 bg-white text-[#2D2824] tabular-nums">
                        {languagesCount}
                      </span>
                      <button
                        type="button"
                        aria-label="افزایش تعداد زبان‌ها"
                        onClick={() => setLanguagesCount((l) => Math.min(10, l + 1))}
                        className="w-11 h-11 rounded-xl border border-[#2D2824]/15 bg-white flex items-center justify-center text-[#2D2824] hover:border-[#2D2824] cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { val: 1, label: 'تک‌زبانه (۱)' },
                      { val: 2, label: 'دوزبانه (۲)' },
                      { val: 3, label: 'سه‌زبانه (۳)' },
                      { val: 4, label: 'چندزبانه (۴+)' },
                    ].map((lang) => {
                      const active =
                        lang.val === 4 ? languagesCount >= 4 : languagesCount === lang.val;
                      return (
                        <button
                          key={lang.val}
                          type="button"
                          onClick={() => setLanguagesCount(lang.val)}
                          className={`min-h-[44px] px-3 py-2.5 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#36302B] border-[#36302B] text-[#FAF8F4]'
                              : 'border-[#2D2824]/12 bg-white text-[#534B44] hover:text-[#2D2824]'
                          }`}
                        >
                          {lang.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xs font-bold text-[#9A7000] mb-3">تحویل‌های UI/UX</h3>
                  {renderOptionGrid('ui_ux', 'multi')}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#9A7000] mb-3">سیستم مدیریت محتوا (CMS)</h3>
                  {renderOptionGrid('cms', 'single-feature')}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xs font-bold text-[#9A7000] mb-3">قابلیت‌های کاربردی</h3>
                  {renderOptionGrid('functional', 'multi')}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#9A7000] mb-3">ماژول‌های فروشگاهی</h3>
                  {renderOptionGrid('ecommerce', 'multi')}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xs font-bold text-[#9A7000] mb-3">CRM و ERP</h3>
                  {renderOptionGrid('crm_erp', 'multi')}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#9A7000] mb-3">هوش مصنوعی و اتوماسیون</h3>
                  {renderOptionGrid('ai_automation', 'multi')}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#9A7000] mb-3">SEO، GEO و سرعت</h3>
                  {renderOptionGrid('seo_perf', 'multi')}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#9A7000] mb-3">زیرساخت و استقرار</h3>
                  {renderOptionGrid('infrastructure', 'single-feature')}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#9A7000] mb-3">PWA و موبایل</h3>
                  {renderOptionGrid('pwa_mobile', 'multi')}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#9A7000] mb-3">پشتیبانی و توسعه مستمر</h3>
                  {renderOptionGrid('maintenance', 'single-feature')}
                </div>
              </div>
            )}

            {step === 5 && (
              <div>
                {trackingCode ? (
                  <div className="py-10 text-center space-y-5">
                    <CheckCircle2 className="w-12 h-12 mx-auto text-[#C99400]" />
                    <h3 className="text-2xl font-bold text-[#2D2824]">
                      درخواست پروژه با موفقیت در CRM ثبت شد
                    </h3>
                    <p className="text-sm leading-7 text-[#534B44] max-w-md mx-auto">
                      کد رهگیری زیر را نگه دارید. تیم مهندسی EDX پس از بررسی نیازمندی‌ها از طریق کانال انتخابی با شما تماس می‌گیرد.
                    </p>
                    <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl border border-[#B57D00]/50 bg-[#FFC400]/14 font-mono text-lg font-bold text-[#2D2824]">
                      <span dir="ltr">{trackingCode}</span>
                      <button
                        type="button"
                        onClick={copyTrackingCode}
                        className="p-1.5 rounded-lg hover:bg-[#2D2824]/10 transition-colors cursor-pointer"
                        aria-label="کپی کد رهگیری"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-emerald-700" />
                        ) : (
                          <Copy className="w-4 h-4 text-[#B57D00]" />
                        )}
                      </button>
                    </div>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={resetWizard}
                        className="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 rounded-full border border-[#2D2824]/15 text-sm font-medium text-[#2D2824] hover:border-[#2D2824] cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>محاسبه پروژه جدید</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitBrief} className="space-y-4">
                    {submitError && (
                      <div className="p-3.5 rounded-xl border border-red-300 bg-red-50 text-red-700 text-sm flex items-start gap-2">
                        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#4B4B52]">
                          نام و نام خانوادگی *
                        </span>
                        <input
                          type="text"
                          required
                          minLength={2}
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#4B4B52]">
                          نام برند / کسب‌وکار
                        </span>
                        <input
                          type="text"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#4B4B52]">ایمیل *</span>
                        <input
                          type="email"
                          required
                          dir="ltr"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#4B4B52]">
                          شماره تماس / تلگرام
                        </span>
                        <input
                          type="text"
                          dir="ltr"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#4B4B52]">شهر / کشور</span>
                        <input
                          type="text"
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#4B4B52]">
                          کانال ترجیحی تماس
                        </span>
                        <select
                          value={preferredChannel}
                          onChange={(e) => setPreferredChannel(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          <option value="email">ایمیل</option>
                          <option value="telegram">تلگرام</option>
                          <option value="whatsapp">واتس‌اپ</option>
                          <option value="phone">تماس تلفنی</option>
                        </select>
                      </label>
                    </div>

                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-[#4B4B52]">
                        بازه زمانی مورد انتظار
                      </span>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className={INPUT_CLASS}
                      >
                        <option value="urgent">فوری (کمتر از ۱ ماه)</option>
                        <option value="1-2 months">۱ تا ۲ ماه</option>
                        <option value="2-4 months">۲ تا ۴ ماه</option>
                        <option value="flexible">انعطاف‌پذیر</option>
                      </select>
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-[#4B4B52]">
                        شرح کوتاه پروژه و اهداف
                      </span>
                      <textarea
                        rows={4}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="خلاصه نیازها، لینک سایت فعلی یا سیستم‌های موردنیاز برای اتصال..."
                        className={INPUT_CLASS}
                      />
                    </label>

                    <label className="flex items-start gap-2.5 text-xs text-[#534B44] cursor-pointer pt-1 leading-6">
                      <input
                        type="checkbox"
                        checked={privacyConsent}
                        onChange={(e) => setPrivacyConsent(e.target.checked)}
                        className="mt-1 accent-[#B57D00]"
                      />
                      <span>
                        با ذخیره این اطلاعات در CRM جهت بررسی پروژه و تماس تیم EDX موافقم.
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-gradient-to-l from-[#FFD633] to-[#F5B000] hover:brightness-105 text-[#2D2824] font-extrabold text-sm transition-all shadow-xs disabled:opacity-60 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {submitting
                          ? pickText(UI_COPY.common.loading, 'fa')
                          : 'ثبت درخواست و دریافت کد رهگیری'}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Step Navigation */}
          {!trackingCode && (
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1) as WizardStepId)}
                className="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 rounded-full border border-[#2D2824]/15 bg-white text-sm font-medium text-[#2D2824] disabled:opacity-40 hover:border-[#B57D00] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
                <span>{pickText(UI_COPY.common.back, 'fa')}</span>
              </button>

              {step < 5 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(5, s + 1) as WizardStepId)}
                  className="inline-flex min-h-[44px] items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-l from-[#FFD633] to-[#F5B000] hover:brightness-105 text-[#2D2824] text-sm font-extrabold transition-all shadow-xs cursor-pointer"
                >
                  <span>{step === 4 ? 'تکمیل و ثبت درخواست' : pickText(UI_COPY.common.next, 'fa')}</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

          {/* Mobile & Tablet In-Wizard Sticky Estimate Bar (stops cleanly before factors & footer) */}
          <div className="lg:hidden sticky bottom-3 z-30 ms-[4.25rem] sm:ms-[4.5rem] rounded-2xl border border-[#2D2824]/14 bg-white/95 backdrop-blur-2xl px-4 py-3 shadow-[0_14px_34px_-12px_rgba(45,40,36,0.22)]">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                className="min-w-0 text-start cursor-pointer"
              >
                <div className="text-[10.5px] font-semibold text-[#766D64] flex items-center gap-1">
                  <span>هزینه تقریبی پروژه (تومان)</span>
                  <ChevronUp className="w-3.5 h-3.5 text-[#B57D00]" />
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-[#2D2824] tabular-nums truncate">
                  {formatToman(estimate.estimatedMin)} – {formatToman(estimate.estimatedMax)}
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileDrawerOpen(false);
                  setStep(5);
                }}
                className="shrink-0 min-h-[40px] px-4 sm:px-5 py-2 rounded-full bg-gradient-to-l from-[#FFD633] to-[#F5B000] text-[#2D2824] text-xs font-extrabold shadow-2xs cursor-pointer whitespace-nowrap"
              >
                ثبت برآورد
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Sticky Live Estimate Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28">
          <div className="edx-glass-panel rounded-3xl p-6">{renderEstimateBody()}</div>
        </aside>
      </div>

      {/* Plain-Language Pricing Factors & Post-Submission Guide */}
      <section className="mt-16 pt-12 border-t border-[#2D2824]/10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-5">
          <h2 className="text-2xl font-bold text-[#2D2824]">
            چه عواملی روی هزینه طراحی سایت و سیستم اثر می‌گذارند؟
          </h2>
          <ul className="divide-y divide-[#2D2824]/10 border-y border-[#2D2824]/10">
            {[
              'نوع پروژه و عمق فنی: یک سایت شرکتی معرفی با یک فروشگاه آنلاین یا سامانه CRM و وب‌اپلیکیشن نیازمند زمان طراحی، دیتابیس و امنیت کاملاً متفاوت است.',
              'تعداد صفحات و زبان‌ها: پشتیبانی همزمان از چند زبان (RTL/LTR) مستلزم چیدمان، کنترل کیفیت و بازبینی جداگانه برای هر زبان است.',
              'طراحی اختصاصی در مقابل ساختار آماده: اگر مسیر فروش یا هویت بصری ویژه‌ای می‌خواهید، زمان بیشتری برای طراحی تجربه کاربری در موبایل و دسکتاپ صرف می‌شود.',
              'پنل مدیریت (CMS) و مدیریت مشتری (CRM): اگر خودتان می‌خواهید محتوا یا قیمت‌ها را تغییر دهید CMS لازم است؛ اگر پیگیری سرنخ و فروش می‌خواهید CRM اضافه می‌شود.',
              'اتصال‌های بیرونی: درگاه پرداخت، ربات تلگرام یا اینستاگرام، اتوماسیون n8n و اتصال امن به API هوش مصنوعی بر حسب تعداد مراحل قیمت‌گذاری می‌شوند.',
            ].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-4 py-4 text-sm leading-8 text-[#534B44]"
              >
                <span className="font-mono text-xs font-bold text-[#B57D00] pt-1 shrink-0 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 edx-glass-panel rounded-3xl p-6 sm:p-8 space-y-5 self-start">
          <h2 className="text-xl font-bold text-[#2D2824]">بعد از ثبت برآورد چه اتفاقی می‌افتد؟</h2>
          <ol className="space-y-4 text-sm leading-8 text-[#534B44]">
            {[
              'بلافاصله یک کد رهگیری اختصاصی دریافت می‌کنید و نیازهای انتخابی شما در CRM ثبت می‌شود.',
              'تیم فنی درخواست را انسانی بررسی می‌کند تا مطمئن شود هیچ ماژول اضافی یا غیرضروری در برآورد شما نبوده است.',
              'پیشنهاد نهایی و زمان‌بندی واقعی بدون اجبار به شروع همکاری برایتان ارسال می‌شود.',
            ].map((stepText, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-[#B57D00] pt-1 shrink-0 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{stepText}</span>
              </li>
            ))}
          </ol>
          <p className="text-xs leading-6 text-[#766D64] pt-3 border-t border-[#2D2824]/10">
            {pickText(UI_COPY.common.estimateDisclaimer, 'fa')}
          </p>
        </div>
      </section>

      {/* Mobile Estimate Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileDrawerOpen(false)}
            className="lg:hidden fixed inset-0 z-50 bg-[#2D2824]/45 backdrop-blur-sm flex items-end"
            role="dialog"
            aria-modal="true"
            aria-label="جزئیات هزینه تقریبی پروژه"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white border-t border-[#2D2824]/12 p-6 space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#2D2824]/10">
                <span className="font-bold text-sm text-[#2D2824]">جزئیات هزینه تقریبی و کد تخفیف</span>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="بستن جزئیات برآورد"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2D2824]/15 text-[#2D2824] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {renderEstimateBody()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}
