import React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import * as SelectPrimitive from '@radix-ui/react-select';
import { Check, ChevronDown, ChevronUp, X } from 'lucide-react';
import { motion } from 'framer-motion';
import type { PortfolioDemoItem } from '../../data/catalog';
import { pickText } from '../../i18n/translations';
import { EdxGlassButton, EdxPrimaryButton } from './EdxButtons';

/* ============================================================================
 * 1. Radix Dialog (shadcn/ui + HeroUI frosted modal architecture)
 * ========================================================================== */

interface EdxDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export const EdxDialog: React.FC<EdxDialogProps> = ({
  open,
  onOpenChange,
  title,
  description,
  maxWidthClass = 'max-w-3xl',
  children,
}) => {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[75] bg-[#121C24]/58 backdrop-blur-sm transition-opacity data-[state=open]:opacity-100 data-[state=closed]:opacity-0" />
        <div className="fixed inset-0 z-[76] flex items-center justify-center p-3.5 sm:p-6 overflow-y-auto pointer-events-none">
          <DialogPrimitive.Content
            dir="rtl"
            className={`pointer-events-auto relative w-full ${maxWidthClass} my-auto max-h-[90vh] overflow-y-auto rounded-3xl border border-[#18212A]/14 bg-white shadow-[0_32px_90px_-24px_rgba(16,32,46,0.45)] focus:outline-none`}
          >
            <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
            {description ? (
              <DialogPrimitive.Description className="sr-only">
                {description}
              </DialogPrimitive.Description>
            ) : null}
            {children}
          </DialogPrimitive.Content>
        </div>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};

/* ============================================================================
 * 2. Shared Demo Inspection Dialog (Reused across HomePage & PortfolioPage)
 * ========================================================================== */

interface DemoInspectionDialogProps {
  demo: PortfolioDemoItem | null;
  onClose: () => void;
  galleryHref?: string;
  galleryLabel?: string;
}

export const DemoInspectionDialog: React.FC<DemoInspectionDialogProps> = ({
  demo,
  onClose,
  galleryHref = '/portfolio',
  galleryLabel = 'مشاهده گالری کامل',
}) => {
  const [viewIndex, setViewIndex] = React.useState(0);

  React.useEffect(() => {
    setViewIndex(0);
  }, [demo?.id]);

  const gallery =
    demo?.gallery && demo.gallery.length > 0
      ? demo.gallery
      : demo
        ? [{ label: 'نمای اصلی پروژه', image: demo.image }]
        : [];
  const activeView = gallery[viewIndex] || gallery[0];

  return (
    <EdxDialog
      open={Boolean(demo)}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      title={demo ? pickText(demo.title, 'fa') : 'جزئیات پروژه EDX'}
      description={demo ? pickText(demo.summary, 'fa') : undefined}
    >
      {demo && activeView && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#18212A]/10">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-[#0F5E72]">
                <span>{pickText(demo.industry, 'fa')}</span>
                {demo.clientCredit && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#43505C] font-bold">{demo.clientCredit}</span>
                  </>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#18212A]">
                {pickText(demo.title, 'fa')}
              </h2>
            </div>
            <DialogPrimitive.Close asChild>
              <button
                type="button"
                aria-label="بستن جزئیات پروژه"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#18212A]/14 text-[#18212A] hover:bg-[#ECF1F5] hover:border-[#0F5E72]/45 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </DialogPrimitive.Close>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#18212A]/10 bg-[#ECF1F5]">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-[#F2F6F9] border-b border-[#18212A]/10">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#18212A]/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#0F5E72]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F2B200]/75" />
              </div>
              {gallery.length > 1 ? (
                <div className="flex flex-wrap items-center gap-1.5">
                  {gallery.map((g, gIdx) => (
                    <button
                      key={g.label}
                      type="button"
                      onClick={() => setViewIndex(gIdx)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                        gIdx === viewIndex
                          ? 'bg-[#0F5E72] text-white'
                          : 'bg-white text-[#43505C] hover:text-[#0F5E72]'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              ) : (
                <span className="text-[11px] font-semibold text-[#64717D]">
                  پیش‌نمایش طراحی اختصاصی EDX
                </span>
              )}
            </div>
            <div className="bg-[#141E26] flex items-center justify-center">
              {demo.videoUrl ? (
                <video
                  key={demo.videoUrl}
                  src={demo.videoUrl}
                  poster={activeView.image}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  aria-label={`ویدیوی معرفی ${pickText(demo.title, 'fa')}`}
                  className="max-h-[460px] w-full object-contain bg-[#141E26]"
                />
              ) : (
                <img
                  src={activeView.image}
                  alt={`${pickText(demo.title, 'fa')} — ${activeView.label}`}
                  referrerPolicy="no-referrer"
                  className="max-h-[460px] w-full object-contain sm:object-cover"
                />
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
            <div className="rounded-2xl border border-[#18212A]/10 bg-[#F6F8FA] p-4 sm:p-5 space-y-1.5">
              <h3 className="text-xs font-extrabold text-[#0F5E72]">نیاز و هدف پروژه</h3>
              <p className="text-xs sm:text-sm leading-7 text-[#43505C]">
                {pickText(demo.challenge, 'fa')}
              </p>
            </div>
            <div className="rounded-2xl border border-[#0F5E72]/22 bg-[#ECF5F8]/75 p-4 sm:p-5 space-y-1.5">
              <h3 className="text-xs font-extrabold text-[#0F5E72]">اجرای اختصاصی تیم EDX</h3>
              <p className="text-xs sm:text-sm leading-7 text-[#18212A]">
                {pickText(demo.solution, 'fa')}
              </p>
            </div>
          </div>

          {demo.highlights && demo.highlights.length > 0 && (
            <div className="rounded-2xl border border-[#18212A]/10 bg-[#F7FAFC] p-4 sm:p-5 space-y-2">
              <div className="text-xs font-extrabold text-[#18212A]">ویژگی‌های شاخص پیاده‌سازی</div>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs leading-6 text-[#43505C]">
                {demo.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-[#0F5E72] shrink-0 mt-1" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#18212A]/10 pt-5">
            <span className="text-xs font-semibold text-[#64717D]">
              ساختار طراحی و کدنویسی اختصاصی تیم EDX
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {demo.liveUrl && (
                <a
                  href={demo.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#0F5E72]/35 bg-[#ECF5F8] px-4 text-xs font-extrabold text-[#0F5E72] hover:bg-[#0F5E72] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>مشاهده وب‌سایت زنده</span>
                </a>
              )}
              <EdxGlassButton to={galleryHref} size="sm" pill onClick={onClose}>
                <span>{galleryLabel}</span>
              </EdxGlassButton>
              <EdxPrimaryButton to="/pricing" size="sm" pill onClick={onClose}>
                <span>برآورد هزینه پروژه مشابه</span>
              </EdxPrimaryButton>
            </div>
          </div>
        </div>
      )}
    </EdxDialog>
  );
};

/* ============================================================================
 * 3. Radix Accordion (shadcn/ui + Park UI crisp editorial index styling)
 * ========================================================================== */

export interface EdxAccordionItem {
  id: string;
  question: string;
  answer: string;
  categoryLabel?: string;
}

interface EdxAccordionProps {
  items: EdxAccordionItem[];
  defaultValue?: string;
  numbered?: boolean;
}

export const EdxAccordion: React.FC<EdxAccordionProps> = ({
  items,
  defaultValue,
  numbered = true,
}) => {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue={defaultValue}
      className="space-y-3"
    >
      {items.map((item, idx) => (
        <AccordionPrimitive.Item
          key={item.id}
          value={item.id}
          className="group rounded-2xl border border-[#18212A]/10 bg-white overflow-hidden transition-all data-[state=open]:border-[#0F5E72]/45 data-[state=open]:shadow-[0_14px_34px_-18px_rgba(15,94,114,0.22)]"
        >
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger className="flex flex-1 items-center justify-between gap-4 px-5 py-4 text-start cursor-pointer transition-colors hover:bg-[#F6F8FA]/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5E72] focus-visible:ring-inset">
              <div className="flex items-center gap-3.5 min-w-0">
                {numbered && (
                  <span className="inline-flex h-7 min-w-[1.85rem] items-center justify-center rounded-lg bg-[#ECF1F5] text-[#0F5E72] font-mono text-[11px] font-bold tabular-nums shrink-0 transition-colors group-data-[state=open]:bg-[#0F5E72] group-data-[state=open]:text-white">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                )}
                <div className="min-w-0">
                  {item.categoryLabel && (
                    <div className="text-[11px] font-bold text-[#0F5E72] mb-0.5">
                      {item.categoryLabel}
                    </div>
                  )}
                  <span className="block text-sm sm:text-[15px] font-bold text-[#18212A] group-data-[state=open]:text-[#0F5E72] transition-colors">
                    {item.question}
                  </span>
                </div>
              </div>

              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#18212A]/10 bg-[#F6F8FA] text-[#64717D] transition-all group-data-[state=open]:border-[#0F5E72]/35 group-data-[state=open]:bg-[#ECF5F8] group-data-[state=open]:text-[#0F5E72]">
                <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>

          <AccordionPrimitive.Content className="edx-accordion-content overflow-hidden">
            <div className="px-5 pb-4 pt-1 ps-5 sm:ps-16 text-xs sm:text-sm leading-7 text-[#43505C] border-t border-[#18212A]/[0.06] bg-[#F8FBFD]">
              {item.answer}
            </div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
};

/* ============================================================================
 * 4. Radix Switch Card (HeroUI / shadcn interactive toggle surface)
 * ========================================================================== */

interface EdxSwitchCardProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  title: string;
  description?: string;
  priceTag?: string;
}

export const EdxSwitchCard: React.FC<EdxSwitchCardProps> = ({
  checked,
  onCheckedChange,
  title,
  description,
  priceTag,
}) => {
  return (
    <div
      onClick={() => onCheckedChange(!checked)}
      className={`group flex items-center justify-between gap-4 rounded-2xl border p-3.5 sm:p-4 transition-all cursor-pointer select-none ${
        checked
          ? 'border-[#0F5E72]/55 bg-[#ECF5F8]/85 shadow-2xs'
          : 'border-[#18212A]/12 bg-white hover:border-[#0F5E72]/35 hover:bg-[#F9FBFD]'
      }`}
    >
      <div className="min-w-0 space-y-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs sm:text-sm font-extrabold text-[#18212A]">{title}</span>
          {priceTag && (
            <span
              className={`text-[11px] font-bold tabular-nums ${
                checked ? 'text-[#0F5E72]' : 'text-[#64717D]'
              }`}
            >
              {priceTag}
            </span>
          )}
        </div>
        {description && (
          <p className="text-[11.5px] leading-5 text-[#43505C]">{description}</p>
        )}
      </div>

      <SwitchPrimitive.Root
        dir="ltr"
        checked={checked}
        onCheckedChange={onCheckedChange}
        onClick={(e) => e.stopPropagation()}
        aria-label={title}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5E72] ${
          checked ? 'bg-[#0F5E72]' : 'bg-[#CBD5E1]'
        }`}
      >
        <SwitchPrimitive.Thumb
          className={`pointer-events-none block h-5 w-5 rounded-full bg-white shadow-sm ring-0 transition-transform duration-200 ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </SwitchPrimitive.Root>
    </div>
  );
};

/* ============================================================================
 * 5. Radix Tabs Wrapper (shadcn / HeroUI / Mantine style switcher)
 * ========================================================================== */

export interface EdxTabItem<T extends string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
  content: React.ReactNode;
}

interface EdxTabsProps<T extends string> {
  items: ReadonlyArray<EdxTabItem<T>>;
  value?: T;
  defaultValue?: T;
  onValueChange?: (val: T) => void;
  layoutId?: string;
  variant?: 'pill' | 'underline';
}

export function EdxTabs<T extends string>({
  items,
  value,
  defaultValue,
  onValueChange,
  layoutId = 'edx-ui-tabs',
  variant = 'pill',
}: EdxTabsProps<T>) {
  const [internalVal, setInternalVal] = React.useState<T>(
    defaultValue ?? (items[0]?.value as T)
  );
  const current = value !== undefined ? value : internalVal;

  const handleChange = (next: string) => {
    const typed = next as T;
    if (value === undefined) setInternalVal(typed);
    onValueChange?.(typed);
  };

  return (
    <TabsPrimitive.Root
      dir="rtl"
      value={current}
      onValueChange={handleChange}
      className="space-y-5"
    >
      <TabsPrimitive.List
        className={
          variant === 'pill'
            ? 'inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-2xl border border-[#18212A]/10 bg-[#ECF1F5] p-1.5'
            : 'flex flex-wrap items-center gap-6 border-b border-[#18212A]/10'
        }
      >
        {items.map((tab) => {
          const active = tab.value === current;
          return (
            <TabsPrimitive.Trigger
              key={tab.value}
              value={tab.value}
              className={
                variant === 'pill'
                  ? `relative z-10 inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'text-white' : 'text-[#43505C] hover:text-[#0F5E72]'
                    }`
                  : `relative pb-3.5 min-h-[44px] inline-flex items-center gap-2 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'text-[#0F5E72]' : 'text-[#64717D] hover:text-[#18212A]'
                    }`
              }
            >
              {active && variant === 'pill' && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-[#0F5E72] shadow-xs"
                />
              )}
              {tab.icon}
              <span>{tab.label}</span>
              {active && variant === 'underline' && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                  className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-gradient-to-l from-[#FFD43B] via-[#F2B200] to-[#0F5E72]"
                />
              )}
            </TabsPrimitive.Trigger>
          );
        })}
      </TabsPrimitive.List>

      {items.map((tab) => (
        <TabsPrimitive.Content
          key={tab.value}
          value={tab.value}
          className="focus:outline-none"
        >
          {tab.content}
        </TabsPrimitive.Content>
      ))}
    </TabsPrimitive.Root>
  );
}

/* ============================================================================
 * 6. Architectural Progress Meter (Mantine / shadcn smooth step progress)
 * ========================================================================== */

interface EdxProgressBarProps {
  value: number;
  max?: number;
  label?: string;
}

export const EdxProgressBar: React.FC<EdxProgressBarProps> = ({
  value,
  max = 100,
  label,
}) => {
  const pct = Math.min(100, Math.max(0, (value / Math.max(max, 1)) * 100));
  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex items-center justify-between text-[11px] font-bold text-[#43505C] tabular-nums">
          <span>{label}</span>
          <span className="text-[#0F5E72]">{Math.round(pct)}٪</span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-[#E1E8EE] border border-[#18212A]/[0.06]">
        <motion.div
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="h-full rounded-full bg-gradient-to-l from-[#0F5E72] via-[#147E96] to-[#F2B200]"
        />
      </div>
    </div>
  );
};

/* ============================================================================
 * 7. Radix Select Dropdown (shadcn/ui + HeroUI elevated RTL popover menu)
 * ========================================================================== */

export interface EdxSelectOption {
  value: string;
  label: string;
  hint?: string;
}

export interface EdxSelectGroup {
  label: string;
  options: EdxSelectOption[];
}

interface EdxSelectProps {
  id?: string;
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  options?: EdxSelectOption[];
  groups?: EdxSelectGroup[];
  ariaLabel?: string;
  triggerClassName?: string;
}

export const EdxSelect: React.FC<EdxSelectProps> = ({
  id,
  value,
  onValueChange,
  placeholder = 'انتخاب کنید...',
  options,
  groups,
  ariaLabel,
  triggerClassName = '',
}) => {
  const renderItems = (items: EdxSelectOption[]) =>
    items.map((opt) => (
      <SelectPrimitive.Item
        key={opt.value}
        value={opt.value}
        className="relative flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-xl py-2.5 ps-9 pe-3 text-[13px] font-medium text-[#18212A] outline-none transition-colors data-[highlighted]:bg-[#ECF5F8] data-[highlighted]:text-[#0F5E72] data-[state=checked]:bg-[#ECF5F8]/80 data-[state=checked]:font-bold data-[state=checked]:text-[#0F5E72]"
      >
        <SelectPrimitive.ItemIndicator className="absolute start-2.5 inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#0F5E72] text-white shadow-2xs">
          <Check className="h-3.5 w-3.5" strokeWidth={2.75} />
        </SelectPrimitive.ItemIndicator>
        <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
        {opt.hint && (
          <span className="text-[11px] font-normal text-[#64717D] shrink-0">
            {opt.hint}
          </span>
        )}
      </SelectPrimitive.Item>
    ));

  return (
    <SelectPrimitive.Root dir="rtl" value={value} onValueChange={onValueChange}>
      <SelectPrimitive.Trigger
        id={id}
        aria-label={ariaLabel}
        className={`group flex w-full min-h-[44px] items-center justify-between gap-2 rounded-xl border border-[#18212A]/15 bg-[#F6F8FA] px-3.5 py-2.5 text-sm font-medium text-[#18212A] transition-all hover:border-[#0F5E72]/45 hover:bg-white focus:outline-none focus:border-[#0F5E72] focus:bg-white data-[state=open]:border-[#0F5E72] data-[state=open]:bg-white data-[state=open]:ring-4 data-[state=open]:ring-[#0F5E72]/10 cursor-pointer ${triggerClassName}`}
      >
        <span className="truncate text-start">
          <SelectPrimitive.Value placeholder={placeholder} />
        </span>
        <SelectPrimitive.Icon asChild>
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white border border-[#18212A]/10 text-[#64717D] transition-all group-hover:border-[#0F5E72]/30 group-hover:text-[#0F5E72] group-data-[state=open]:bg-[#ECF5F8] group-data-[state=open]:border-[#0F5E72]/35 group-data-[state=open]:text-[#0F5E72]">
            <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180" />
          </span>
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>

      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          dir="rtl"
          position="popper"
          sideOffset={6}
          align="start"
          className="edx-select-content relative z-[120] w-[var(--radix-select-trigger-width)] min-w-[240px] max-h-[320px] overflow-hidden rounded-2xl border border-[#18212A]/12 bg-white/98 backdrop-blur-xl shadow-[0_24px_60px_-18px_rgba(15,35,50,0.28)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none h-[2.5px] w-full bg-gradient-to-l from-[#0F5E72] via-[#147E96] to-[#F2B200]"
          />

          <SelectPrimitive.ScrollUpButton className="flex h-7 cursor-default items-center justify-center bg-gradient-to-b from-white to-white/80 text-[#0F5E72] border-b border-[#18212A]/[0.06]">
            <ChevronUp className="h-4 w-4" />
          </SelectPrimitive.ScrollUpButton>

          <SelectPrimitive.Viewport className="p-1.5 max-h-[272px] overflow-y-auto space-y-1">
            {groups && groups.length > 0
              ? groups.map((group, gIdx) => (
                  <SelectPrimitive.Group key={group.label} className={gIdx > 0 ? 'pt-1.5 mt-1 border-t border-[#18212A]/[0.07]' : ''}>
                    <SelectPrimitive.Label className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-extrabold text-[#0F5E72]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F2B200]" aria-hidden="true" />
                      <span>{group.label}</span>
                    </SelectPrimitive.Label>
                    <div className="space-y-0.5">{renderItems(group.options)}</div>
                  </SelectPrimitive.Group>
                ))
              : options
                ? renderItems(options)
                : null}
          </SelectPrimitive.Viewport>

          <SelectPrimitive.ScrollDownButton className="flex h-7 cursor-default items-center justify-center bg-gradient-to-t from-white to-white/80 text-[#0F5E72] border-t border-[#18212A]/[0.06]">
            <ChevronDown className="h-4 w-4" />
          </SelectPrimitive.ScrollDownButton>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
};
