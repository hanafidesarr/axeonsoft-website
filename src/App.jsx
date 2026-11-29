import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams, useNavigate, useLocation, useOutletContext, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ScrollToTop from './components/ScrollToTop';
import PageLoader from './components/PageLoader';
import { content } from './data/translations';

// Smart language detection:
// 1. Saved manual preference in localStorage
// 2. Indonesian Timezones (WIB, WITA, WIT) or browser locale
// 3. Fallback to English for international visitors
export const detectInitialLanguage = () => {
  if (typeof window === 'undefined') return 'en';

  try {
    const saved = localStorage.getItem('axeon_lang');
    if (saved === 'id' || saved === 'en') {
      return saved;
    }
  } catch (e) {
    // localStorage unavailable
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const indonesianTimezones = [
      'Asia/Jakarta',
      'Asia/Pontianak',
      'Asia/Makassar',
      'Asia/Jayapura',
      'Asia/Ujung_Pandang'
    ];
    if (indonesianTimezones.includes(tz)) {
      return 'id';
    }
  } catch (e) {
    // ignore
  }

  try {
    const languages = navigator.languages || [navigator.language || ''];
    const isIndonesian = languages.some(l => l && l.toLowerCase().startsWith('id'));
    if (isIndonesian) {
      return 'id';
    }
  } catch (e) {
    // ignore
  }

  return 'en';
};

// Code-split pages for high performance
const HomePage = lazy(() => import('./pages/HomePage'));
const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const BookingPage = lazy(() => import('./pages/BookingPage'));
const EcommercePage = lazy(() => import('./pages/EcommercePage'));
const SocialMediaPage = lazy(() => import('./pages/SocialMediaPage'));
const AboutUsPage = lazy(() => import('./pages/AboutUsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LandingPageService = lazy(() => import('./pages/LandingPageService'));
const GamesPage = lazy(() => import('./pages/GamesPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// Route wrapper that injects current lang and translations
function LocalizedRoute({ Component }) {
  const { lang, t } = useOutletContext();
  return <Component lang={lang} t={t} />;
}

// Root redirect based on visitor geo/locale
function RootRedirect() {
  const initialLang = detectInitialLanguage();
  return <Navigate to={`/${initialLang}`} replace />;
}

// Redirect non-prefixed legacy URLs (e.g. /solutions/website-catalog -> /id/solutions/website-catalog)
function LegacyRouteRedirect() {
  const location = useLocation();
  const initialLang = detectInitialLanguage();
  const targetPath = `/${initialLang}${location.pathname}${location.search}${location.hash}`;
  return <Navigate to={targetPath} replace />;
}

// Layout wrapper for all /:lang routes
function LanguageLayout() {
  const { lang } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const isValidLang = lang === 'en' || lang === 'id';
  const activeLang = isValidLang ? lang : 'en';
  const t = content[activeLang];

  useEffect(() => {
    if (isValidLang) {
      try {
        document.documentElement.lang = activeLang;
        localStorage.setItem('axeon_lang', activeLang);
      } catch (e) {
        // ignore
      }
    }
  }, [isValidLang, activeLang]);

  if (!isValidLang) {
    return (
      <div className="min-h-screen bg-[#080c16] text-slate-100 flex flex-col font-sans selection:bg-[#fec003] selection:text-slate-950">
        <ScrollToTop />
        <Navbar lang="en" onSwitchLang={(nextLang) => navigate(`/${nextLang}`)} t={content.en} />
        <main className="flex-grow">
          <NotFoundPage t={content.en} lang="en" />
        </main>
        <Footer t={content.en} lang="en" />
      </div>
    );
  }

  const handleSwitchLang = (targetLang) => {
    if (targetLang === activeLang) return;
    try {
      localStorage.setItem('axeon_lang', targetLang);
    } catch (e) {
      // ignore
    }

    // Replace the /:lang prefix in the current pathname
    const pathParts = location.pathname.split('/').filter(Boolean);
    if (pathParts.length > 0 && (pathParts[0] === 'en' || pathParts[0] === 'id')) {
      pathParts[0] = targetLang;
    } else {
      pathParts.unshift(targetLang);
    }
    const newPath = '/' + pathParts.join('/') + location.search + location.hash;
    navigate(newPath);
  };

  return (
    <div className="min-h-screen bg-[#080c16] text-slate-100 flex flex-col font-sans selection:bg-[#fec003] selection:text-slate-950">
      <ScrollToTop />

      {/* Global Navigation Bar */}
      <Navbar lang={activeLang} onSwitchLang={handleSwitchLang} t={t} />

      {/* Dynamic Route Pages */}
      <main className="flex-grow">
        <Suspense fallback={<PageLoader />}>
          <Outlet context={{ lang: activeLang, t }} />
        </Suspense>
      </main>

      {/* Global Footer */}
      <Footer t={t} lang={activeLang} />

      {/* Persistent Floating WhatsApp Consultation */}
      <FloatingWhatsApp lang={activeLang} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Localized Routes with /:lang prefix */}
        <Route path="/:lang" element={<LanguageLayout />}>
          {/* Homepage */}
          <Route index element={<LocalizedRoute Component={HomePage} />} />

          {/* Solution 1: Website Catalog */}
          <Route path="solutions/website-catalog" element={<LocalizedRoute Component={CatalogPage} />} />
          <Route path="catalog" element={<LocalizedRoute Component={CatalogPage} />} />

          {/* Solution 2: Online Booking */}
          <Route path="solutions/online-booking" element={<LocalizedRoute Component={BookingPage} />} />
          <Route path="booking" element={<LocalizedRoute Component={BookingPage} />} />

          {/* Solution 3: Ecommerce */}
          <Route path="solutions/ecommerce" element={<LocalizedRoute Component={EcommercePage} />} />
          <Route path="ecommerce" element={<LocalizedRoute Component={EcommercePage} />} />

          {/* Solution 4: Social Media Management */}
          <Route path="solutions/social-media" element={<LocalizedRoute Component={SocialMediaPage} />} />
          <Route path="social-media" element={<LocalizedRoute Component={SocialMediaPage} />} />
          <Route path="social-media-management" element={<LocalizedRoute Component={SocialMediaPage} />} />

          {/* Company: About Us & Why Us */}
          <Route path="about-us" element={<LocalizedRoute Component={AboutUsPage} />} />
          <Route path="why-us" element={<LocalizedRoute Component={AboutUsPage} />} />

          {/* Contact */}
          <Route path="contact" element={<LocalizedRoute Component={ContactPage} />} />

          {/* Secondary / Specialized Capabilities */}
          <Route path="landing-page" element={<LocalizedRoute Component={LandingPageService} />} />
          <Route path="games" element={<LocalizedRoute Component={GamesPage} />} />

          {/* 404 inside valid language scope */}
          <Route path="*" element={<LocalizedRoute Component={NotFoundPage} />} />
        </Route>

        {/* Root URL redirect */}
        <Route path="/" element={<RootRedirect />} />

        {/* Legacy un-prefixed URLs fallback redirection */}
        <Route path="/solutions/website-catalog" element={<LegacyRouteRedirect />} />
        <Route path="/catalog" element={<LegacyRouteRedirect />} />
        <Route path="/solutions/online-booking" element={<LegacyRouteRedirect />} />
        <Route path="/booking" element={<LegacyRouteRedirect />} />
        <Route path="/solutions/ecommerce" element={<LegacyRouteRedirect />} />
        <Route path="/ecommerce" element={<LegacyRouteRedirect />} />
        <Route path="/solutions/social-media" element={<LegacyRouteRedirect />} />
        <Route path="/social-media" element={<LegacyRouteRedirect />} />
        <Route path="/social-media-management" element={<LegacyRouteRedirect />} />
        <Route path="/about-us" element={<LegacyRouteRedirect />} />
        <Route path="/why-us" element={<LegacyRouteRedirect />} />
        <Route path="/contact" element={<LegacyRouteRedirect />} />
        <Route path="/landing-page" element={<LegacyRouteRedirect />} />
        <Route path="/games" element={<LegacyRouteRedirect />} />

        {/* Catch-all to legacy redirect */}
        <Route path="*" element={<LegacyRouteRedirect />} />
      </Routes>
    </BrowserRouter>
  );
}
