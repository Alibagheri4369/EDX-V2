import React, { Component, lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { AiAdvisorWidget } from './components/ai/AiAdvisorWidget';
import { SeoHead } from './components/seo/SeoHead';
import { HomePage } from './pages/HomePage';

// Route-level code splitting for faster initial load on "/"
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage })));
const ProductsPage = lazy(() => import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage })));
const AcademyPage = lazy(() => import('./pages/AcademyPage').then((m) => ({ default: m.AcademyPage })));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const InfoPage = lazy(() => import('./pages/InfoPage').then((m) => ({ default: m.InfoPage })));
const LoginPage = lazy(() => import('./pages/LoginPage'));

const ClientPortalPage = lazy(() => import('./pages/workspace/ClientPortalPage'));
const CrmPage = lazy(() => import('./pages/workspace/CrmPage'));
const ProjectsPage = lazy(() => import('./pages/workspace/ProjectsPage'));
const FinancePage = lazy(() => import('./pages/workspace/FinancePage'));
const SupportPage = lazy(() => import('./pages/workspace/SupportPage'));
const AdminCmsPage = lazy(() => import('./pages/workspace/AdminCmsPage'));

class ErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAF8F4] text-[#2D2824] px-4 text-center">
          <div className="max-w-md space-y-4">
            <h1 className="text-2xl font-bold">خطایی در نمایش صفحه رخ داد</h1>
            <p className="text-sm text-[#766D64] leading-7">
              در بارگذاری این بخش مشکلی پیش آمد. بارگذاری مجدد صفحه معمولاً مشکل را برطرف می‌کند.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-full bg-gradient-to-l from-[#FFD633] to-[#F5B000] text-[#2D2824] text-sm font-extrabold cursor-pointer"
            >
              بارگذاری مجدد صفحه
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center bg-[#FAF8F4] text-[#766D64] text-sm">
      در حال بارگذاری...
    </div>
  );
}

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#2D2824]">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <AiAdvisorWidget />
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="min-h-[72vh] pt-32 pb-20 flex flex-col items-center justify-center text-center px-5 space-y-5">
      <div className="font-latin-display text-6xl font-extrabold text-[#B57D00]" dir="ltr">
        404
      </div>
      <h1 className="text-2xl sm:text-3xl font-bold text-[#2D2824]">صفحه مورد نظر پیدا نشد</h1>
      <p className="text-sm text-[#766D64] max-w-md leading-8">
        آدرسی که وارد کرده‌اید جابه‌جا شده یا در وب‌سایت EDX وجود ندارد. می‌توانید به صفحه اصلی برگردید یا خدمات ما را ببینید.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="px-6 py-3 rounded-full bg-gradient-to-l from-[#FFD633] to-[#F5B000] hover:brightness-105 text-[#2D2824] text-sm font-extrabold transition-all shadow-xs"
        >
          بازگشت به صفحه اصلی
        </Link>
        <Link
          to="/services"
          className="px-6 py-3 rounded-full border border-[#2D2824]/15 bg-white text-[#2D2824] text-sm font-semibold hover:border-[#B57D00]/45 transition-colors"
        >
          مشاهده خدمات
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <AppProvider>
          <BrowserRouter>
            <ScrollToTop />
            <SeoHead />
            <Suspense fallback={<PageFallback />}>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
                <Route path="/about" element={<PublicLayout><AboutPage /></PublicLayout>} />
                <Route path="/services" element={<PublicLayout><ServicesPage /></PublicLayout>} />
                <Route path="/services/:slug" element={<PublicLayout><ServicesPage /></PublicLayout>} />
                <Route path="/pricing" element={<PublicLayout><PricingPage /></PublicLayout>} />
                <Route path="/portfolio" element={<PublicLayout><PortfolioPage /></PublicLayout>} />
                <Route path="/products" element={<PublicLayout><ProductsPage /></PublicLayout>} />
                <Route path="/academy" element={<PublicLayout><AcademyPage /></PublicLayout>} />
                <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />
                <Route path="/payment-methods" element={<PublicLayout><InfoPage pageKey="payment-methods" /></PublicLayout>} />
                <Route path="/privacy" element={<PublicLayout><InfoPage pageKey="privacy" /></PublicLayout>} />
                <Route path="/terms" element={<PublicLayout><InfoPage pageKey="terms" /></PublicLayout>} />
                <Route path="/login" element={<PublicLayout><LoginPage /></PublicLayout>} />

                {/* Workspace & Client Portal Routes */}
                <Route path="/portal" element={<ClientPortalPage />} />
                <Route path="/app/crm" element={<CrmPage />} />
                <Route path="/app/projects" element={<ProjectsPage />} />
                <Route path="/app/finance" element={<FinancePage />} />
                <Route path="/app/support" element={<SupportPage />} />
                <Route path="/admin" element={<AdminCmsPage />} />

                {/* 404 */}
                <Route path="*" element={<PublicLayout><NotFoundPage /></PublicLayout>} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </AppProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
