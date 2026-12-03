import { useState, useEffect, lazy, Suspense } from 'react';
import { useLanguage } from './i18n/LanguageContext';
import { servicesData } from './data/servicesData';
import { DynamicSections } from './components/DynamicSections';
import { useSiteContent } from './context/ContentContext';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ServicePage = lazy(() => import('./pages/ServicePage').then((m) => ({ default: m.ServicePage })));
const EnergyPage = lazy(() => import('./pages/EnergyPage').then((m) => ({ default: m.EnergyPage })));
const EngineeringPage = lazy(() => import('./pages/EngineeringPage').then((m) => ({ default: m.EngineeringPage })));
const ProjectPage = lazy(() => import('./pages/ProjectPage').then((m) => ({ default: m.ProjectPage })));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const MaintenancePage = lazy(() => import('./pages/MaintenancePage').then((m) => ({ default: m.MaintenancePage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then((m) => ({ default: m.BlogPage })));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage').then((m) => ({ default: m.BlogPostPage })));

function renderServiceIcon(serviceId: string, className = 'size-4') {
  switch (serviceId) {
    case 'energia-solar':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      );
    case 'sistemas-hibridos':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      );
    case 'armazenamento':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="16" height="10" rx="2" />
          <line x1="22" y1="11" x2="22" y2="13" />
          <line x1="6" y1="12" x2="10" y2="12" />
          <line x1="8" y1="10" x2="8" y2="14" />
        </svg>
      );
    case 'mini-redes':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M7 7h10M5 12h14M8 17h8M4 22l8-20 8 20" />
        </svg>
      );
    case 'eficiencia-energetica':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z" />
          <path d="M9 21h6" />
        </svg>
      );
    case 'engenharia-electrica':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case 'instalacoes-especiais':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M9 9h6v6H9z" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
        </svg>
      );
    case 'automacao-controlo':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
    case 'infraestruturas-criticas':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M12 8v5M12 16h.01" />
        </svg>
      );
    case 'data-centers':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="8" rx="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" strokeWidth={2.5} />
          <line x1="6" y1="18" x2="6.01" y2="18" strokeWidth={2.5} />
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
  }
}

export function App() {
  // Flag para colocar o site em manutenção
  const isMaintenanceMode = false;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileEnergyOpen, setMobileEnergyOpen] = useState(false);
  const [mobileEngOpen, setMobileEngOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const { lang, toggleLanguage, t } = useLanguage();
  const { hero, banners, sectionImages, blogPosts, contacts, footer } = useSiteContent();
  const hasPublishedBlogPosts = blogPosts.some((p) => p.published);

  const energyServices = Object.values(servicesData).filter((s) => s.divisionCode === '01');
  const engineeringServices = Object.values(servicesData).filter((s) => s.divisionCode === '02');

  // Router state
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('skm-engineering');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('energia-solar');
  const [selectedServiceContext, setSelectedServiceContext] = useState<string>('');
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string>('');

  // One-time fluid entrance animation for the initial site load
  const [initialEntrance, setInitialEntrance] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialEntrance(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, []);

  // Dynamic document title for SEO
  useEffect(() => {
    const titles: Record<string, { pt: string; en: string }> = {
      home: { pt: 'LECASU | Soluções em Energia e Engenharia', en: 'LECASU | Energy & Engineering Solutions' },
      about: { pt: 'Sobre Nós | LECASU', en: 'About Us | LECASU' },
      energy: { pt: 'Soluções de Energia | LECASU', en: 'Energy Solutions | LECASU' },
      engineering: { pt: 'Soluções de Engenharia | LECASU', en: 'Engineering Solutions | LECASU' },
      service: { pt: 'Serviços | LECASU', en: 'Services | LECASU' },
      'service-detail': { pt: 'Detalhe de Serviço | LECASU', en: 'Service Detail | LECASU' },
      project: { pt: 'Projetos | LECASU', en: 'Projects | LECASU' },
      'project-detail': { pt: 'Ficha de Projeto | LECASU', en: 'Project Details | LECASU' },
      blog: { pt: 'Blog & Artigos | LECASU', en: 'Blog & Articles | LECASU' },
      'blog-post': { pt: 'Artigo | LECASU', en: 'Article | LECASU' },
      contact: { pt: 'Contactos | LECASU', en: 'Contact Us | LECASU' },
      admin: { pt: 'Painel CMS | LECASU', en: 'CMS Panel | LECASU' }
    };
    const entry = titles[currentPage] || titles.home;
    document.title = lang === 'pt' ? entry.pt : entry.en;
  }, [currentPage, lang]);

  // Scroll detection for sticky header legibility
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync hash on initial load
  useEffect(() => {
    const handleHash = () => {
      const raw = window.location.hash.replace('#', '').toLowerCase();
      if (raw.startsWith('project/')) {
        const pid = raw.replace('project/', '');
        if (pid) {
          setSelectedProjectId(pid);
          setCurrentPage('project-detail');
          return;
        }
      }
      if (raw.startsWith('service/')) {
        const sid = raw.replace('service/', '');
        if (sid) {
          setSelectedServiceId(sid);
          setCurrentPage('service-detail');
          return;
        }
      }
      if (raw.startsWith('blog/')) {
        const slug = raw.replace('blog/', '');
        if (slug) {
          setSelectedBlogSlug(slug);
          setCurrentPage('blog-post');
          return;
        }
      }
      if (['about', 'service', 'energy', 'engineering', 'project', 'contact', 'admin', 'blog'].includes(raw)) {
        setCurrentPage(raw);
      } else {
        setCurrentPage('home');
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigateTo = (page: string, context?: string) => {
    if (page === 'contact' && context) {
      setSelectedServiceContext(context);
    }
    if (page === 'project-detail' && context) {
      setSelectedProjectId(context);
    }
    if (page === 'service-detail' && context) {
      setSelectedServiceId(context);
    }
    if (page.startsWith('blog/')) {
      const slug = page.replace('blog/', '');
      setSelectedBlogSlug(slug);
      setCurrentPage('blog-post');
      window.location.hash = page;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setMobileMenuOpen(false);
      return;
    }
    setCurrentPage(page);
    if (page === 'home') {
      window.location.hash = '';
    } else if (page === 'project-detail') {
      window.location.hash = `project/${context || selectedProjectId}`;
    } else if (page === 'service-detail') {
      window.location.hash = `service/${context || selectedServiceId}`;
    } else {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const openProjectDetail = (projectId: string) => {
    setSelectedProjectId(projectId);
    setCurrentPage('project-detail');
    window.location.hash = `project/${projectId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  // Hero Counter animations
  const [installedCount, setInstalledCount] = useState(0);
  const [savingsCount, setSavingsCount] = useState(0);
  const [ratingCount, setRatingCount] = useState(0);

  useEffect(() => {
    if (currentPage === 'home') {
      let current = 0;
      const interval = setInterval(() => {
        current += 1;
        setInstalledCount(Math.min(25, Math.floor(current * 1)));
        setSavingsCount(Math.min(12, Math.floor(current * 0.5)));
        setRatingCount(Math.min(4, Math.floor(current * 0.2)));
        if (current >= 25) clearInterval(interval);
      }, 40);
      return () => clearInterval(interval);
    }
  }, [currentPage]);

  // Entrance and scroll reveal animation for elements entering the site
  useEffect(() => {
    const checkReveals = () => {
      const targets = document.querySelectorAll<HTMLElement>(
        '.reveal-item:not([data-revealed="true"]), .reveal-fade:not([data-revealed="true"]), .reveal-scale:not([data-revealed="true"]), .reveal-from-top:not([data-revealed="true"]), .reveal-from-bottom:not([data-revealed="true"]), .reveal-from-left:not([data-revealed="true"]), .reveal-from-right:not([data-revealed="true"])'
      );

      if (!targets.length) return;

      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const el = entry.target as HTMLElement;
                el.setAttribute('data-revealed', 'true');
                el.classList.add('is-revealed');
                observer.unobserve(el);
              }
            });
          },
          {
            threshold: 0.02,
            rootMargin: '60px 0px -20px 0px'
          }
        );

        targets.forEach((el) => {
          // Immediately reveal elements that are already within or near the viewport on entrance
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight + 60 && rect.bottom > -60) {
            el.setAttribute('data-revealed', 'true');
            el.classList.add('is-revealed');
          } else {
            observer.observe(el);
          }
        });
      } else {
        targets.forEach((el) => {
          el.setAttribute('data-revealed', 'true');
          el.classList.add('is-revealed');
        });
      }
    };

    checkReveals();
    const timer1 = setTimeout(checkReveals, 80);
    const timer2 = setTimeout(checkReveals, 400);

    // Guaranteed fallback: reveal any remaining unrevealed elements after 2.5s
    const fallbackTimer = setTimeout(() => {
      document
        .querySelectorAll<HTMLElement>(
          '.reveal-item:not([data-revealed="true"]), .reveal-fade:not([data-revealed="true"]), .reveal-scale:not([data-revealed="true"]), .reveal-from-top:not([data-revealed="true"]), .reveal-from-bottom:not([data-revealed="true"]), .reveal-from-left:not([data-revealed="true"]), .reveal-from-right:not([data-revealed="true"])'
        )
        .forEach((el) => {
          el.setAttribute('data-revealed', 'true');
          el.classList.add('is-revealed');
        });
    }, 2500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(fallbackTimer);
    };
  }, [currentPage]);

  if (currentPage === 'admin') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#101010]" />}>
        <AdminPage onNavigate={navigateTo} />
      </Suspense>
    );
  }

  if (isMaintenanceMode) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#101010]" />}>
        <MaintenancePage />
      </Suspense>
    );
  }

  return (
    <div className="font-instrument-sans min-h-full flex flex-col text-body bg-white selection:bg-primary selection:text-white">
      {/* 1. FLOATING HEADER / NAVBAR */}
      <div className={`fixed top-0 left-0 w-full z-50 pt-3 lg:pt-4 transition-colors duration-300 ${initialEntrance ? 'hero-enter-nav' : ''
        }`}>
        <div className="container">
          <div className={`border flex items-center rounded-full transition-colors duration-300 w-full mx-auto px-5 sm:px-6 lg:px-8 py-2.5 lg:py-3.5 shadow-none ${scrolled
            ? 'border-white/20 bg-[#12161a]/85 backdrop-blur-xl shadow-none'
            : 'border-white/15 bg-black/30 backdrop-blur-md shadow-none'
            }`}>
            <button
              onClick={() => navigateTo('home')}
              className="group flex items-center gap-2.5 shrink-0 cursor-pointer"
              aria-label="LECASU Home"
            >
              <img alt="LECASU" width={302} height={72} className="w-auto h-9 lg:h-10" src="/lecasu/lecasu-logo.png" />
            </button>

            {/* Desktop Navigation */}
            <nav className="items-center hidden flex-1 min-w-0 gap-4 lg:flex">
              <ul className="flex items-center justify-center flex-1 gap-1 lg:gap-2 whitespace-nowrap">
                {/* Home */}
                <li className="relative">
                  <button
                    type="button"
                    onClick={() => navigateTo('home')}
                    className={`relative flex items-center justify-center min-w-[72px] px-3 py-2 text-base font-medium rounded-lg transition-colors duration-200 cursor-pointer ${currentPage === 'home' ? 'text-primary' : 'text-white hover:text-primary'
                      }`}
                  >
                    {t('Home')}
                  </button>
                </li>

                {/* Sobre nós */}
                <li className="relative">
                  <button
                    onClick={() => navigateTo('about')}
                    className={`relative flex items-center justify-center min-w-[96px] px-3 py-2 text-base font-medium rounded-lg transition-colors duration-200 cursor-pointer ${currentPage === 'about' ? 'text-primary' : 'text-white hover:text-primary'
                      }`}
                  >
                    {t('About')}
                  </button>
                </li>

                {/* Energia with Dropdown */}
                <li className="relative group/energy">
                  <button
                    onClick={() => navigateTo('energy')}
                    className={`relative flex items-center gap-1.5 px-3.5 py-2 justify-between text-base font-medium rounded-lg transition-colors duration-200 cursor-pointer ${currentPage === 'energy' ? 'text-primary' : 'text-white hover:text-primary'
                      }`}
                  >
                    <span>{lang === 'pt' ? 'Energia' : 'Energy'}</span>
                    <svg
                      className="size-3.5 text-white/60 transition-transform duration-200 group-hover/energy:rotate-180 group-hover/energy:text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Dropdown Menu - Ajustado na borda do menu */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 lg:pt-[18px] w-80 invisible opacity-0 translate-y-1 group-hover/energy:visible group-hover/energy:opacity-100 group-hover/energy:translate-y-0 transition-all duration-200 pointer-events-none group-hover/energy:pointer-events-auto z-50">
                    <div className="bg-[#12161a]/98 backdrop-blur-2xl border border-white/15 rounded-[10px] p-[10px] shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
                      <div className="space-y-1">
                        {energyServices.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => navigateTo('service-detail', item.id)}
                            className="w-full flex items-center gap-3 px-3 py-2 text-sm text-left text-white/90 hover:text-white hover:bg-white/10 rounded-[8px] transition-colors group/item cursor-pointer"
                          >
                            <span className="size-8 rounded-[8px] bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#FF8200] group-hover/item:border-[#FF8200]/50 group-hover/item:bg-[#FF8200]/10 transition-colors">
                              {renderServiceIcon(item.id, 'size-4')}
                            </span>
                            <span className="font-medium flex-1">{lang === 'pt' ? item.title.pt : item.title.en}</span>
                            <svg className="size-3 text-white/30 group-hover/item:text-primary group-hover/item:translate-x-0.5 transition-all shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                        ))}
                      </div>
                      <div className="mt-2 pt-2 border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => navigateTo('energy')}
                          className="w-full flex items-center justify-between px-3 py-1.5 text-xs font-semibold text-[#FF8200] hover:text-[#FFAA42] hover:bg-white/5 rounded-[6px] transition-colors cursor-pointer"
                        >
                          <span>{lang === 'pt' ? 'Ver toda a divisão Energia' : 'View all Energy division'}</span>
                          <span>→</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </li>

                {/* Engenharia with Dropdown */}
                <li className="relative group/eng">
                  <button
                    onClick={() => navigateTo('engineering')}
                    className={`relative flex items-center gap-1.5 px-3.5 py-2 justify-between text-base font-medium rounded-lg transition-colors duration-200 cursor-pointer ${currentPage === 'engineering' ? 'text-primary' : 'text-white hover:text-primary'
                      }`}
                  >
                    <span>{lang === 'pt' ? 'Engenharia' : 'Engineering'}</span>
                    <svg
                      className="size-3.5 text-white/60 transition-transform duration-200 group-hover/eng:rotate-180 group-hover/eng:text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Dropdown Menu - Ajustado na borda do menu */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 lg:pt-[18px] w-80 invisible opacity-0 translate-y-1 group-hover/eng:visible group-hover/eng:opacity-100 group-hover/eng:translate-y-0 transition-all duration-200 pointer-events-none group-hover/eng:pointer-events-auto z-50">
                    <div className="bg-[#12161a]/98 backdrop-blur-2xl border border-white/15 rounded-[10px] p-[10px] shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
                      <div className="space-y-1">
                        {engineeringServices.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => navigateTo('service-detail', item.id)}
                            className="w-full flex items-center gap-3 px-3 py-2 text-sm text-left text-white/90 hover:text-white hover:bg-white/10 rounded-[8px] transition-colors group/item cursor-pointer"
                          >
                            <span className="size-8 rounded-[8px] bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#4B83CC] group-hover/item:border-[#4B83CC]/50 group-hover/item:bg-[#0F294A]/30 transition-colors">
                              {renderServiceIcon(item.id, 'size-4')}
                            </span>
                            <span className="font-medium flex-1">{lang === 'pt' ? item.title.pt : item.title.en}</span>
                            <svg className="size-3 text-white/30 group-hover/item:text-primary group-hover/item:translate-x-0.5 transition-all shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                        ))}
                      </div>
                      <div className="mt-2 pt-2 border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => navigateTo('engineering')}
                          className="w-full flex items-center justify-between px-3 py-1.5 text-xs font-semibold text-[#4B83CC] hover:text-[#7BA6DE] hover:bg-white/5 rounded-[6px] transition-colors cursor-pointer"
                        >
                          <span>{lang === 'pt' ? 'Ver toda a divisão Engenharia' : 'View all Engineering division'}</span>
                          <span>→</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </li>

                {/* Projectos */}
                <li className="relative">
                  <button
                    type="button"
                    onClick={() => navigateTo('project')}
                    className={`relative flex items-center px-3.5 py-2 justify-between text-base font-medium rounded-lg transition-colors duration-200 cursor-pointer ${currentPage === 'project' ? 'text-primary' : 'text-white hover:text-primary'
                      }`}
                  >
                    {t('Project')}
                  </button>
                </li>

                {hasPublishedBlogPosts && (
                  <li className="relative">
                    <button
                      onClick={() => navigateTo('blog')}
                      className={`relative flex items-center px-3.5 py-2 justify-between text-base font-medium rounded-lg transition-colors duration-200 cursor-pointer ${currentPage === 'blog' || currentPage === 'blog-post' ? 'text-primary' : 'text-white hover:text-primary'
                        }`}
                    >
                      Blog
                    </button>
                  </li>
                )}

                {/* Contactos */}
                <li className="relative">
                  <button
                    onClick={() => navigateTo('contact')}
                    className={`relative flex items-center px-3.5 py-2 justify-between text-base font-medium rounded-lg transition-colors duration-200 cursor-pointer ${currentPage === 'contact' ? 'text-primary' : 'text-white hover:text-primary'
                      }`}
                  >
                    {t('Contact')}
                  </button>
                </li>
              </ul>

              {/* Language Toggle Button */}
              <button
                type="button"
                onClick={toggleLanguage}
                title={lang === 'pt' ? 'Mudar para Inglês (Switch to English)' : 'Switch to Portuguese (Mudar para Português)'}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 w-[74px] h-10 lg:h-11 rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 hover:border-primary/60 text-sm font-semibold tracking-wide transition-colors cursor-pointer"
              >
                <svg className="size-4 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18" />
                </svg>
                <span>{lang === 'pt' ? 'EN' : 'PT'}</span>
              </button>

              {/* Get in touch CTA */}
              <a
                href="https://simulador.lecasu.co.mz"
                target="_blank"
                rel="noopener noreferrer"
                className="group/button inline-flex shrink-0 items-center justify-between whitespace-nowrap border-2 bg-clip-padding transition-colors outline-none select-none cursor-pointer tracking-[.5px] border-primary bg-primary text-white hover:bg-primary-dark hover:border-primary-dark fill-white min-w-[215px] h-10 lg:h-12 gap-3 pl-5 pr-2 sm:pl-6 sm:pr-2 font-medium rounded-full text-sm sm:text-base shadow-none hover:shadow-none"
              >
                <span>{t('Request a Proposal')}</span>
                <span className="size-7 sm:size-8 rounded-full bg-black flex items-center justify-center text-white shrink-0 shadow-xs transition-transform group-hover/button:translate-x-0.5">
                  <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </a>
            </nav>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="relative z-50 flex lg:hidden flex-col items-center justify-center gap-1.25 rounded-full transition-colors duration-200 bg-white/10 ml-auto size-10 cursor-pointer"
            >
              <span className="block h-0.5 w-5 rounded-full bg-white transition-all duration-300 origin-center"></span>
              <span className="block h-0.5 w-5 rounded-full bg-white transition-all duration-300"></span>
              <span className="block h-0.5 w-5 rounded-full bg-white transition-all duration-300 origin-center"></span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 z-50"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}

      {/* Mobile Drawer Aside */}
      <aside
        className={`fixed top-0 start-0 z-50 flex h-full w-70 max-w-[85vw] flex-col bg-darker/95 backdrop-blur-2xl transition-transform duration-300 ease-in-out lg:hidden ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="p-6 flex items-center justify-between border-b border-white/10">
          <img alt="LECASU" width={160} height={40} className="h-8 w-auto" src="/lecasu/lecasu-logo.png" />
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-white text-2xl p-1 cursor-pointer"
          >
            &times;
          </button>
        </div>
        <nav className="flex flex-col flex-1 px-6 pt-6 pb-10">
          <ul className="flex flex-col flex-1 gap-2">
            <li>
              <button
                onClick={() => navigateTo('home')}
                className={`w-full text-left py-2 font-medium ${currentPage === 'home' ? 'text-primary' : 'text-white'}`}
              >
                {t('Home')}
              </button>
            </li>
            <li>
              <button
                onClick={() => navigateTo('about')}
                className={`w-full text-left py-2 font-medium ${currentPage === 'about' ? 'text-primary' : 'text-white hover:text-primary'}`}
              >
                {t('About Us')}
              </button>
            </li>
            {/* Energia */}
            <li>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => navigateTo('energy')}
                  className={`py-2 font-medium ${currentPage === 'energy' ? 'text-primary' : 'text-white hover:text-primary'}`}
                >
                  {lang === 'pt' ? 'Energia' : 'Energy'}
                </button>
                <button
                  type="button"
                  onClick={() => setMobileEnergyOpen(!mobileEnergyOpen)}
                  className="p-2 text-white/60 hover:text-white cursor-pointer"
                  aria-label="Expandir Energia"
                >
                  <svg className={`size-4 transition-transform duration-200 ${mobileEnergyOpen ? 'rotate-180 text-primary' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
              {mobileEnergyOpen && (
                <ul className="pl-3 border-l border-white/10 space-y-1.5 my-1.5">
                  {energyServices.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => navigateTo('service-detail', item.id)}
                        className={`w-full flex items-center gap-2.5 py-1.5 text-sm ${selectedServiceId === item.id && currentPage === 'service-detail' ? 'text-primary font-medium' : 'text-white/75 hover:text-white'}`}
                      >
                        <span className="shrink-0 text-[#FF8200]">{renderServiceIcon(item.id, 'size-3.5')}</span>
                        <span>{lang === 'pt' ? item.title.pt : item.title.en}</span>
                      </button>
                    </li>
                  ))}
                  <li>
                    <button
                      onClick={() => navigateTo('energy')}
                      className="w-full text-left py-1.5 text-xs text-[#FF8200] font-semibold hover:underline"
                    >
                      {lang === 'pt' ? 'Ver toda a divisão Energia →' : 'View all Energy solutions →'}
                    </button>
                  </li>
                </ul>
              )}
            </li>

            {/* Engenharia */}
            <li>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => navigateTo('engineering')}
                  className={`py-2 font-medium ${currentPage === 'engineering' ? 'text-primary' : 'text-white hover:text-primary'}`}
                >
                  {lang === 'pt' ? 'Engenharia' : 'Engineering'}
                </button>
                <button
                  type="button"
                  onClick={() => setMobileEngOpen(!mobileEngOpen)}
                  className="p-2 text-white/60 hover:text-white cursor-pointer"
                  aria-label="Expandir Engenharia"
                >
                  <svg className={`size-4 transition-transform duration-200 ${mobileEngOpen ? 'rotate-180 text-primary' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
              {mobileEngOpen && (
                <ul className="pl-3 border-l border-white/10 space-y-1.5 my-1.5">
                  {engineeringServices.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => navigateTo('service-detail', item.id)}
                        className={`w-full flex items-center gap-2.5 py-1.5 text-sm ${selectedServiceId === item.id && currentPage === 'service-detail' ? 'text-primary font-medium' : 'text-white/75 hover:text-white'}`}
                      >
                        <span className="shrink-0 text-[#4B83CC]">{renderServiceIcon(item.id, 'size-3.5')}</span>
                        <span>{lang === 'pt' ? item.title.pt : item.title.en}</span>
                      </button>
                    </li>
                  ))}
                  <li>
                    <button
                      onClick={() => navigateTo('engineering')}
                      className="w-full text-left py-1.5 text-xs text-[#4B83CC] font-semibold hover:underline"
                    >
                      {lang === 'pt' ? 'Ver toda a divisão Engenharia →' : 'View all Engineering solutions →'}
                    </button>
                  </li>
                </ul>
              )}
            </li>
            <li>
              <button
                onClick={() => navigateTo('project')}
                className={`w-full text-left py-2 font-medium ${currentPage === 'project' ? 'text-primary' : 'text-white hover:text-primary'}`}
              >
                {t('Projects')}
              </button>
            </li>
            <li>
              <button
                onClick={() => navigateTo('contact')}
                className={`w-full text-left py-2 font-medium ${currentPage === 'contact' ? 'text-primary' : 'text-white hover:text-primary'}`}
              >
                {t('Contact Us')}
              </button>
            </li>
          </ul>
          <button
            type="button"
            onClick={toggleLanguage}
            className="w-full mt-4 py-2.5 rounded-full border border-white/20 bg-white/10 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <svg className="size-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18" />
            </svg>
            <span>{lang === 'pt' ? 'Mudar para Inglês (EN)' : 'Switch to Portuguese (PT)'}</span>
          </button>

          <a
            href="https://simulador.lecasu.co.mz"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="group/button w-full mt-6 py-2.5 sm:py-3 rounded-full bg-primary text-white font-medium flex items-center justify-center gap-3 pl-6 pr-2 shadow-lg"
          >
            <span>{t('Request a Proposal')}</span>
            <span className="size-8 rounded-full bg-black flex items-center justify-center text-white shrink-0 shadow-xs transition-transform group-hover/button:translate-x-0.5">
              <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </a>
        </nav>
      </aside>

      {/* 2. DYNAMIC PAGE ROUTER */}
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        {currentPage === 'about' && (
          <AboutPage
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteModalOpen(true)}
          />
        )}

        {currentPage === 'energy' && (
          <EnergyPage
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteModalOpen(true)}
          />
        )}

        {currentPage === 'engineering' && (
          <EngineeringPage
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteModalOpen(true)}
          />
        )}

        {currentPage === 'service' && (
          <ServicePage
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteModalOpen(true)}
          />
        )}

        {currentPage === 'project' && (
          <ProjectPage
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteModalOpen(true)}
            onSelectProject={openProjectDetail}
          />
        )}

        {currentPage === 'project-detail' && (
          <ProjectDetailPage
            projectId={selectedProjectId}
            onNavigate={navigateTo}
            onSelectProject={openProjectDetail}
          />
        )}

        {currentPage === 'service-detail' && (
          <ServiceDetailPage
            serviceId={selectedServiceId}
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteModalOpen(true)}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteModalOpen(true)}
            initialService={selectedServiceContext}
          />
        )}

        {currentPage === 'blog' && (
          <BlogPage onNavigate={navigateTo} />
        )}

        {currentPage === 'blog-post' && (
          <BlogPostPage slug={selectedBlogSlug} onNavigate={navigateTo} />
        )}
      </Suspense>

      {/* HOME PAGE */}
      {currentPage === 'home' && (
        <div>
          {/* SECÇÃO 1 & 2 — HEADER, HERO E INDICADOR DE RESULTADOS */}
          <header className="relative flex flex-col bg-[#0f0f0f]">
            <div className="relative z-20 flex flex-col justify-center min-h-screen min-h-[100vh] min-h-[100dvh] pt-[calc(var(--menubar-height)-1rem)] pb-8">
              {/* Background image covering the full 100vh */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 bg-darker parallax-bg">
                <img
                  alt="Hero background"
                  width={1920}
                  height={1010}
                  className={`object-cover object-center w-full h-full ${initialEntrance ? 'hero-enter-bg' : ''}`}
                  src={banners.home || hero.image || "/lecasu/hero-home-v4.jpg"}
                />
                {/* Gradiente direcional equilibrado para visualização nítida da imagem e legibilidade do texto */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/35 to-black/25 pointer-events-none"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45 pointer-events-none"></div>
              </div>

              {/* Main Hero Content com divisão de 50% / 50% */}
              <div className="container py-4 sm:py-6 lg:py-8">
                <div className="row items-center">
                  {/* Lado Esquerdo — 50% */}
                  <div className="column-12 lg:column-6 xl:column-6">
                    <div className="max-w-2xl">
                      <h1 className={`text-white font-bold text-4xl sm:text-5xl lg:text-[3.15rem] xl:text-[3.5rem] leading-[1.14] mb-5 sm:mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] whitespace-pre-line ${initialEntrance ? 'hero-enter-title' : ''
                        }`}>
                        {lang === 'pt' ? hero.title.pt : hero.title.en}
                      </h1>
                      <p className={`text-base sm:text-lg leading-relaxed text-white mb-7 sm:mb-9 max-w-lg drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)] text-justify hero-desc-justified whitespace-pre-line ${initialEntrance ? 'hero-enter-desc' : ''
                        }`}>
                        {lang === 'pt' ? hero.description.pt : hero.description.en}
                      </p>

                      <ul className={`flex flex-wrap items-center gap-4 mb-8 sm:mb-10 ${initialEntrance ? 'hero-enter-cta' : ''
                        }`}>
                        <li>
                          {/* Botão com feixe de luz animado caminhando na borda e ícone em círculo preto */}
                          <button
                            type="button"
                            onClick={() => navigateTo('project')}
                            className="relative inline-flex items-center justify-center p-[2px] rounded-full overflow-hidden group/beam shadow-sm hover:shadow transition-all cursor-pointer select-none active:scale-[0.98]"
                          >
                            {/* Feixe de luz caminhando sobre a borda */}
                            <span
                              aria-hidden="true"
                              className="absolute inset-[-150%] m-auto aspect-square w-[350%] animate-border-beam bg-[conic-gradient(from_0deg,transparent_0_65%,rgba(255,163,71,0.3)_72%,#ff8000_82%,#ffffff_91%,#ff8000_96%,transparent_100%)] pointer-events-none"
                            />

                            {/* Botão interno com ícone de seta dentro de círculo preto */}
                            <span className="relative z-10 inline-flex shrink-0 items-center justify-center whitespace-nowrap bg-primary text-white group-hover/beam:bg-primary-dark fill-white h-12 lg:h-14 gap-3.5 rounded-full pl-7 pr-2.5 sm:pr-3 text-sm font-semibold tracking-[0.5px] transition-colors">
                              <span>{lang === 'pt' ? 'Ver Projetos' : 'View Projects'}</span>
                              <span className="size-8 sm:size-9 rounded-full bg-black flex items-center justify-center text-white shrink-0 shadow-xs transition-transform group-hover/beam:translate-x-0.5">
                                <svg
                                  className="size-4"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2.5}
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                </svg>
                              </span>
                            </span>
                          </button>
                        </li>
                      </ul>

                      {/* Contadores no modelo anterior (sem cards, sem pontinhos, com divisores elegantes) */}
                      <div className={`pt-6 border-t border-white/20 ${initialEntrance ? 'hero-enter-stats' : ''
                        }`}>
                        <ul className="flex items-center gap-4 sm:gap-6 lg:gap-8">
                          <li>
                            <div className="text-3xl lg:text-4xl font-bold text-white mb-1.5">
                              <span className="tabular-nums inline-block">{installedCount}+</span>
                            </div>
                            <div className="text-xs tracking-[1px] font-medium text-white/70 leading-snug">
                              {lang === 'pt' ? <>Projetos <br /> entregues</> : <>Projects <br /> delivered</>}
                            </div>
                          </li>
                          <li className="h-10 border-l border-white/20"></li>
                          <li>
                            <div className="text-3xl lg:text-4xl font-bold text-white mb-1.5">
                              <span className="tabular-nums inline-block">{savingsCount}+</span>
                            </div>
                            <div className="text-xs tracking-[1px] font-medium text-white/70 leading-snug">
                              {lang === 'pt' ? <>Especialistas <br /> híbridos e off-grid</> : <>Hybrid &amp; off-grid <br /> specialists</>}
                            </div>
                          </li>
                          <li className="h-10 border-l border-white/20"></li>
                          <li>
                            <div className="text-3xl lg:text-4xl font-bold text-white mb-1.5">
                              <span className="tabular-nums inline-block">{ratingCount}+</span>
                            </div>
                            <div className="text-xs tracking-[1px] font-medium text-white/70 leading-snug">
                              {lang === 'pt' ? <>Operações em <br /> Moçambique</> : <>Operations across <br /> Mozambique</>}
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Lado Direito — 50% livre para visualização da imagem de fundo */}
                  <div className="hidden lg:block lg:column-6 xl:column-6"></div>
                </div>
              </div>
            </div>
          </header>

          {/* MAIN HOME SECTIONS */}
          <main className="relative flex flex-col overflow-x-hidden">
            {/* SECÇÃO 3 — QUEM SOMOS */}
            <section id="sobre" className="relative w-full py-16 sm:py-20 lg:py-24 bg-white">
              <div className="section-content relative">
                <div className="container">
                  <div className="row items-stretch gy-10 lg:gy-0">
                    {/* Lado Esquerdo (50%) — Imagem alinhada com a altura do texto de cima a baixo */}
                    <div className="column-12 lg:column-6 flex flex-col">
                      <div className="reveal-item reveal-delay-100 relative w-full h-full flex flex-col flex-1 max-w-lg lg:max-w-none mx-auto">
                        <div className="relative w-full h-full min-h-[380px] lg:min-h-0 rounded-3xl overflow-hidden shadow-xl group flex-1">
                          <img
                            alt="LECASU Soluções de Energia e Engenharia Eléctrica"
                            width={700}
                            height={700}
                            className="absolute inset-0 w-full h-full object-cover object-center"
                            src={sectionImages.aboutTeam || "/lecasu/incubox-site.jpeg"}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"></div>

                          {/* Badge de destaque na base da imagem */}
                          <div className="absolute bottom-6 left-6 z-20 p-4 sm:p-4.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E9E9E9] shadow-xl flex items-center gap-3.5">
                            <div className="bg-[#101010] rounded-xl size-11 sm:size-12 flex items-center justify-center text-white shadow-md shrink-0">
                              <svg viewBox="0 0 24 24" className="size-6 fill-current">
                                <path d="M12 2L14.5 7H9.5L12 2ZM4 11H8V15H3.5L4 11ZM10 11H14V15H10V11ZM16 11H20L20.5 15H16V11ZM2 17H7.5L7 21H1.5L2 17ZM9.5 17H14.5L14.5 21H9.5V17ZM16.5 17H22L22.5 21H17L16.5 17Z" />
                              </svg>
                            </div>
                            <div>
                              <div className="text-[0.7rem] font-bold tracking-wider text-gray-500">{t('Engenharia')}</div>
                              <div className="font-bold text-darker text-base">{t('Solar & Híbrido')}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Lado Direito (50%) — Quem Somos */}
                    <div className="column-12 lg:column-6 flex flex-col justify-between">
                      <div className="reveal-item reveal-delay-200 lg:ps-8 xl:ps-12 flex flex-col justify-between h-full">
                        <div>
                          <div className="text-[#101010] font-bold text-sm tracking-wider mb-2">{t('Quem Somos')}</div>
                          <h2 className="text-2xl sm:text-3xl lg:text-4xl leading-[1.2] font-bold text-darker mb-6 text-pretty">
                            {t('Somos uma empresa de engenharia que acredita no valor de fazer bem as coisas.')}
                          </h2>

                          <div className="space-y-4 text-base/relaxed text-body mb-8 text-pretty">
                            <p>
                              {t('A LECASU é uma empresa moçambicana dedicada ao desenvolvimento de soluções de energia e engenharia eléctrica para clientes residenciais, comerciais, industriais e institucionais.')}
                            </p>
                            <p>
                              {t('Trabalhamos em cada projecto com um objectivo claro: compreender as necessidades do cliente e encontrar uma solução técnica que seja segura, viável e duradoura.')}
                            </p>
                            <p>
                              {t('A nossa actividade abrange estudos e projectos de engenharia, sistemas solares fotovoltaicos, soluções híbridas, instalações eléctricas, manutenção e assistência técnica.')}
                            </p>
                            <p>
                              {t('Acreditamos que um bom projecto não termina com a entrega dos equipamentos. É preciso acompanhar, resolver problemas e garantir que o investimento continua a produzir resultados.')}
                            </p>
                            <p className="font-medium text-darker">
                              {t('É assim que queremos construir a nossa história: um projecto, um cliente e uma relação de confiança de cada vez.')}
                            </p>
                          </div>
                        </div>

                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => navigateTo('about')}
                            className="group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap border-2 bg-clip-padding transition-all outline-none select-none cursor-pointer tracking-[.5px] border-[#101010] bg-[#101010] text-white hover:bg-[#252525] hover:border-[#252525] fill-white h-12 lg:h-14 gap-3.5 rounded-full pl-7 pr-2.5 sm:pr-3 text-sm font-semibold shadow-lg hover:shadow-black/20"
                          >
                            <span>{t('Saber Mais')}</span>
                            <span className="size-8 sm:size-9 rounded-full bg-black flex items-center justify-center text-white shrink-0 shadow-xs transition-transform group-hover/button:translate-x-0.5">
                              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                              </svg>
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECÇÃO 4 — ÁREAS DE ATUAÇÃO EM DESTAQUE */}
            <section id="solucoes" className="relative w-full py-20 lg:py-24 xl:py-30 bg-[#0F294A]">
              <div className="section-content relative">
                <div className="container">
                  <div className="row items-stretch gy-8 mb-16">
                    <div className="column-12 lg:column-6 flex flex-col justify-between">
                      <div className="reveal-item reveal-delay-100 flex flex-col h-full justify-between lg:pe-8 xl:pe-12">
                        <div className="mb-8 xl:mb-12">
                          <div className="text-white/80 font-semibold text-sm tracking-wider mb-2">{t('What We Deliver')}</div>
                          <h2 className="text-3xl lg:text-4xl xl:text-5xl leading-[1.167] font-bold text-white mb-4 xl:mb-6 text-pretty">
                            {t('Engineered for Maximum Energy Reliability')}
                          </h2>
                        </div>
                        <div className="bg-[#101010] p-8 sm:p-10 rounded-2xl mt-auto flex gap-6 shadow-xl border border-white/10">
                          <div className="w-1 bg-[#FFFFFF] shrink-0 rounded-full"></div>
                          <blockquote className="text-lg sm:text-xl 2xl:text-2xl leading-snug text-white">
                            {t('Decarbonization requires balance between legacy systems and emerging technologies. Between the environment and business economies.')}
                          </blockquote>
                        </div>
                      </div>
                    </div>

                    <div className="column-12 lg:column-6 flex flex-col">
                      <div className="reveal-item reveal-delay-300 relative w-full h-full flex flex-col flex-1 max-w-lg lg:max-w-none mx-auto">
                        <div className="relative w-full h-full min-h-[360px] lg:min-h-0 rounded-2xl overflow-hidden shadow-xl group flex-1">
                          <img
                            alt="Solar Panel Grid Solution"
                            width={764}
                            height={738}
                            className="absolute inset-0 w-full h-full object-cover object-center"
                            src="/lecasu/solar-site.jpeg"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Grelha de Duas Áreas Oficiais em Destaque (Energy Solutions & Engineering Solutions) */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Destaque 1: Energy Solutions */}
                    <div className="rounded-[10px] border border-white/20 bg-white p-[10px] shadow-[0_10px_35px_rgba(0,0,0,0.12)] flex flex-col justify-between">
                      <div className="p-2 sm:p-3">
                        <h3 className="text-2xl sm:text-3xl font-bold text-[#101010] mb-3">
                          {lang === 'pt' ? 'Soluções de Energia' : 'Energy Solutions'}
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-5">
                          {lang === 'pt'
                            ? 'Produção e gestão de energia limpa com sistemas solares fotovoltaicos, soluções híbridas e armazenamento de alta capacidade.'
                            : 'Clean power production and storage with solar photovoltaic arrays, hybrid architectures, and battery systems.'}
                        </p>

                        {/* Imagem */}
                        <div className="relative aspect-[16/9] w-full rounded-[8px] overflow-hidden bg-gray-100 mb-5">
                          <img
                            src={sectionImages.cardEnergy || "/lecasu/card-energy-solutions-v2.jpg"}
                            alt="Energy Solutions - LECASU"
                            className="w-full h-full object-cover object-center"
                          />
                        </div>
                      </div>

                      {/* Botão de Ação */}
                      <button
                        type="button"
                        onClick={() => navigateTo('energy')}
                        className="w-full py-3 px-5 rounded-[10px] bg-[#101010] text-white text-sm font-semibold hover:bg-[#252525] transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                      >
                        <span>{lang === 'pt' ? 'Conhecer Energy Solutions' : 'Explore Energy Solutions'}</span>
                        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                        </svg>
                      </button>
                    </div>

                    {/* Destaque 2: Engineering Solutions */}
                    <div className="rounded-[10px] border border-white/20 bg-white p-[10px] shadow-[0_10px_35px_rgba(0,0,0,0.12)] flex flex-col justify-between">
                      <div className="p-2 sm:p-3">
                        <h3 className="text-2xl sm:text-3xl font-bold text-[#101010] mb-3">
                          {lang === 'pt' ? 'Soluções de Engenharia' : 'Engineering Solutions'}
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-5">
                          {lang === 'pt'
                            ? 'Engenharia técnica avançada, automação industrial, alimentação crítica e infra-estruturas essenciais para operações contínuas.'
                            : 'Advanced electrical engineering, industrial automation, critical power systems, and mission-critical facilities.'}
                        </p>

                        {/* Imagem */}
                        <div className="relative aspect-[16/9] w-full rounded-[8px] overflow-hidden bg-gray-100 mb-5">
                          <img
                            src={sectionImages.cardEngineering || "/lecasu/card-engineering-solutions-v2.jpg"}
                            alt="Engineering Solutions - LECASU"
                            className="w-full h-full object-cover object-center"
                          />
                        </div>
                      </div>

                      {/* Botão de Ação */}
                      <button
                        type="button"
                        onClick={() => navigateTo('engineering')}
                        className="w-full py-3 px-5 rounded-[10px] bg-[#101010] text-white text-sm font-semibold hover:bg-[#252525] transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                      >
                        <span>{lang === 'pt' ? 'Conhecer Engineering Solutions' : 'Explore Engineering Solutions'}</span>
                        <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECÇÃO 5 — PROJECTOS EM DESTAQUE (Grelha de 3 Projectos em Linha) */}
            <section id="projectos-destaque" className="relative w-full py-20 lg:py-24 xl:py-28 bg-white">
              <div className="container">
                {/* Cabeçalho da Secção */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#E9E9E9]">
                  <div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101010] leading-tight">
                      {lang === 'pt' ? 'Projectos em Destaque' : 'Featured Projects'}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('project')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#101010] hover:text-[#252525] transition-colors cursor-pointer group"
                  >
                    <span>{lang === 'pt' ? 'Ver Todos os Projectos' : 'View All Projects'}</span>
                    <svg className="size-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  </button>
                </div>

                {/* Grelha de 3 Projectos em Linha */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {/* Projecto 1: SKM Engineering */}
                  <div
                    onClick={() => openProjectDetail('skm-engineering')}
                    className="reveal-item relative rounded-[10px] overflow-hidden shadow-lg min-h-[460px] lg:min-h-[480px] w-full flex flex-col justify-end bg-darker cursor-pointer"
                  >
                    <img
                      alt="SKM Engineering"
                      className="absolute inset-0 w-full h-full object-cover object-center"
                      src="/lecasu/official-project-skm.jpg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/65 to-black/20 pointer-events-none"></div>
                    <div className="relative z-10 p-[10px] sm:p-[12px] flex flex-col justify-end w-full">
                      <div className="mb-2.5 flex items-center gap-2">
                        <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold tracking-wider backdrop-blur-md">
                          {lang === 'pt' ? 'Solar C&I ligado à rede' : 'Grid-tied C&I'}
                        </span>
                      </div>
                      <h3 className="text-xl lg:text-2xl leading-snug font-bold text-white mb-1 line-clamp-2">
                        SKM Engineering
                      </h3>
                      <p className="text-xs sm:text-sm text-white/75 mb-4 line-clamp-1">
                        {lang === 'pt' ? 'Maputo, Moçambique' : 'Maputo, Mozambique'}
                      </p>
                      <div className="pt-3.5 border-t border-white/20 grid grid-cols-3 gap-2">
                        <div>
                          <div className="text-sm lg:text-base font-bold text-white truncate">80 kWp</div>
                          <div className="text-[10px] text-white/60 font-medium tracking-wider truncate">
                            {lang === 'pt' ? 'Capacidade' : 'Capacity'}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm lg:text-base font-bold text-white truncate">
                            {lang === 'pt' ? 'Sincronismo' : 'Diesel sync'}
                          </div>
                          <div className="text-[10px] text-white/60 font-medium tracking-wider truncate">
                            {lang === 'pt' ? 'Gerador' : 'Generator'}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm lg:text-base font-bold text-white truncate">65%</div>
                          <div className="text-[10px] text-white/60 font-medium tracking-wider truncate">
                            {lang === 'pt' ? 'Poupança' : 'Fuel saved'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Projecto 2: GAPI - INCUBOX 2 */}
                  <div
                    onClick={() => openProjectDetail('incubox-2')}
                    className="reveal-item relative rounded-[10px] overflow-hidden shadow-lg min-h-[460px] lg:min-h-[480px] w-full flex flex-col justify-end bg-darker cursor-pointer"
                  >
                    <img
                      alt="GAPI - INCUBOX 2"
                      className="absolute inset-0 w-full h-full object-cover object-center"
                      src="/lecasu/official-project-incubox.jpeg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/65 to-black/20 pointer-events-none"></div>
                    <div className="relative z-10 p-[10px] sm:p-[12px] flex flex-col justify-end w-full">
                      <div className="mb-2.5 flex items-center gap-2">
                        <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold tracking-wider backdrop-blur-md">
                          {lang === 'pt' ? 'Cabines Solares Rurais' : 'Rural Solar Cabins'}
                        </span>
                      </div>
                      <h3 className="text-xl lg:text-2xl leading-snug font-bold text-white mb-1 line-clamp-2">
                        GAPI - INCUBOX 2
                      </h3>
                      <p className="text-xs sm:text-sm text-white/75 mb-4 line-clamp-1">
                        {lang === 'pt' ? 'Cabo Delgado, Nampula e Niassa' : 'Cabo Delgado, Nampula & Niassa'}
                      </p>
                      <div className="pt-3.5 border-t border-white/20 grid grid-cols-3 gap-2">
                        <div>
                          <div className="text-sm lg:text-base font-bold text-white truncate">68.2 kWp</div>
                          <div className="text-[10px] text-white/60 font-medium tracking-wider truncate">
                            {lang === 'pt' ? 'Capacidade' : 'Capacity'}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm lg:text-base font-bold text-white truncate">
                            {lang === 'pt' ? '11 cabines' : '11 cabins'}
                          </div>
                          <div className="text-[10px] text-white/60 font-medium tracking-wider truncate">
                            {lang === 'pt' ? 'Unidades' : 'Units'}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm lg:text-base font-bold text-white truncate">100%</div>
                          <div className="text-[10px] text-white/60 font-medium tracking-wider truncate">
                            {lang === 'pt' ? 'Autonomia' : 'Off-grid'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Projecto 3: IJCSUD - Capela da Machava */}
                  <div
                    onClick={() => openProjectDetail('ijcsud-sistemas-fotovoltaicos')}
                    className="reveal-item relative rounded-[10px] overflow-hidden shadow-lg min-h-[460px] lg:min-h-[480px] w-full flex flex-col justify-end bg-darker cursor-pointer"
                  >
                    <img
                      alt="IJCSUD - Capela da Machava"
                      className="absolute inset-0 w-full h-full object-cover object-center"
                      src="/lecasu/machava-capela-solar-aerial-overview.jpg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/65 to-black/20 pointer-events-none"></div>
                    <div className="relative z-10 p-[10px] sm:p-[12px] flex flex-col justify-end w-full">
                      <div className="mb-2.5 flex items-center gap-2">
                        <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold tracking-wider backdrop-blur-md">
                          {lang === 'pt' ? 'Fotovoltaico com Armazenamento' : 'Solar PV & Storage'}
                        </span>
                      </div>
                      <h3 className="text-xl lg:text-2xl leading-snug font-bold text-white mb-1 line-clamp-2">
                        {lang === 'pt' ? 'IJCSUD - Capela da Machava' : 'LDS Church - Machava Chapel'}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/75 mb-4 line-clamp-1">
                        {lang === 'pt' ? 'Província de Maputo' : 'Maputo Province'}
                      </p>
                      <div className="pt-3.5 border-t border-white/20 grid grid-cols-3 gap-2">
                        <div>
                          <div className="text-sm lg:text-base font-bold text-white truncate">3 x 12 kWp</div>
                          <div className="text-[10px] text-white/60 font-medium tracking-wider truncate">
                            {lang === 'pt' ? 'Capacidade' : 'Capacity'}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm lg:text-base font-bold text-white truncate">20 kWh</div>
                          <div className="text-[10px] text-white/60 font-medium tracking-wider truncate">
                            {lang === 'pt' ? 'Baterias BESS' : 'Storage'}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm lg:text-base font-bold text-white truncate">2025</div>
                          <div className="text-[10px] text-white/60 font-medium tracking-wider truncate">
                            {lang === 'pt' ? 'Conclusão' : 'Year'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECÇÃO 6 — HOW IT WORKS (Fundo Branco) */}
            <section id="how-it-works" className="relative w-full py-20 lg:py-24 xl:py-30 bg-white">
              <div className="section-head relative mb-10 xl:mb-15">
                <div className="container">
                  <div className="justify-center text-center row">
                    <div className="lg:column-6 xl:column-5">
                      <div className="reveal-item reveal-delay-100 2xl:px-8">
                        <h2 className="text-darker font-bold text-3xl lg:text-4xl xl:text-5xl leading-[1.166] mb-5">
                          {t('How It Works')}
                        </h2>
                        <p className="text-base xl:text-lg leading-relaxed text-body">
                          {t("From consultation to activation. Together, our customers are reshaping the region's energy footprint.")}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="section-content relative">
                <div className="container">
                  <div className="relative z-0">
                    <div className="hidden xl:block absolute top-7 left-[12%] w-[76%] h-0.5 bg-[#E9E9E9] -z-1"></div>

                    <div className="justify-between row gy-6">
                      <div className="md:column-6 xl:column-3">
                        <div className="reveal-item text-center px-4 xl:px-0 2xl:px-4 reveal-delay-100">
                          <div className="mb-6 size-14 rounded-full border-2 border-[#101010] bg-white text-lg font-semibold flex justify-center items-center text-[#101010] mx-auto shadow-md">
                            01
                          </div>
                          <h5 className="font-semibold text-xl xl:text-2xl leading-normal text-darker mb-4">
                            {t('Consultation')}
                          </h5>
                          <p className="text-sm xl:text-base leading-relaxed text-body">
                            {t('Expert evaluation of your energy needs and site potential.')}
                          </p>
                        </div>
                      </div>

                      <div className="md:column-6 xl:column-3">
                        <div className="reveal-item text-center px-4 xl:px-0 2xl:px-4 reveal-delay-200">
                          <div className="mb-6 size-14 rounded-full border-2 border-[#101010] bg-white text-lg font-semibold flex justify-center items-center text-[#101010] mx-auto shadow-md">
                            02
                          </div>
                          <h5 className="font-semibold text-xl xl:text-2xl leading-normal text-darker mb-4">
                            {t('Custom Design')}
                          </h5>
                          <p className="text-sm xl:text-base leading-relaxed text-body">
                            {t('Precision engineering blueprints tailored to your property.')}
                          </p>
                        </div>
                      </div>

                      <div className="md:column-6 xl:column-3">
                        <div className="reveal-item text-center px-4 xl:px-0 2xl:px-4 reveal-delay-300">
                          <div className="mb-6 size-14 rounded-full border-2 border-[#101010] bg-white text-lg font-semibold flex justify-center items-center text-[#101010] mx-auto shadow-md">
                            03
                          </div>
                          <h5 className="font-semibold text-xl xl:text-2xl leading-normal text-darker mb-4">
                            {t('Professional Install')}
                          </h5>
                          <p className="text-sm xl:text-base leading-relaxed text-body">
                            {t('Rapid, clean deployment by our certified master technicians.')}
                          </p>
                        </div>
                      </div>

                      <div className="md:column-6 xl:column-3">
                        <div className="reveal-item text-center px-4 xl:px-0 2xl:px-4 reveal-delay-400">
                          <div className="mb-6 size-14 rounded-full border-2 border-[#101010] bg-white text-lg font-semibold flex justify-center items-center text-[#101010] mx-auto shadow-md">
                            04
                          </div>
                          <h5 className="font-semibold text-xl xl:text-2xl leading-normal text-darker mb-4">
                            {t('Activation')}
                          </h5>
                          <p className="text-sm xl:text-base leading-relaxed text-body">
                            {t('System testing, utility interconnection, and live monitoring.')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECÇÃO 7 — PORQUÊ A LECASU (Divisão Cinza) */}
            <section id="why-lecasu" className="relative w-full py-20 lg:py-24 xl:py-30 bg-[#f8f9fa] border-y border-gray-200/70">
              <div className="section-head relative mb-12 xl:mb-16">
                <div className="container">
                  <div className="justify-center text-center row">
                    <div className="lg:column-8 xl:column-7">
                      <div className="reveal-item reveal-delay-100">
                        <div className="text-[#101010] font-bold text-sm tracking-wider mb-3">
                          {t('Porquê a LECASU')}
                        </div>
                        <p className="text-base/relaxed text-body max-w-2xl mx-auto">
                          {t('Combinamos capacidade técnica avançada, execução rápida e acompanhamento operacional contínuo para garantir estabilidade energética duradoura.')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="section-content relative">
                <div className="container">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="reveal-item p-8 bg-white shadow-md rounded-2xl border-b-4 border-[#101010] h-full flex flex-col justify-between">
                      <div>
                        <div className="text-[#101010] font-bold text-3xl mb-3">01</div>
                        <h4 className="text-xl font-bold text-darker mb-3">{t('African Expertise')}</h4>
                        <p className="text-sm/relaxed text-body">
                          {t('Profundo conhecimento das normas elétricas de Moçambique, da rede da EDM e dos desafios climáticos locais de alta temperatura.')}
                        </p>
                      </div>
                    </div>

                    <div className="reveal-item p-8 bg-white shadow-md rounded-2xl border-b-4 border-[#101010] h-full flex flex-col justify-between">
                      <div>
                        <div className="text-[#101010] font-bold text-3xl mb-3">02</div>
                        <h4 className="text-xl font-bold text-darker mb-3">{t('Hybrid Systems Capability')}</h4>
                        <p className="text-sm/relaxed text-body">
                          {t('Integração perfeita entre energia solar fotovoltaica, bancos de baterias e geradores a diesel, reduzindo combustível em até 60-80%.')}
                        </p>
                      </div>
                    </div>

                    <div className="reveal-item p-8 bg-white shadow-md rounded-2xl border-b-4 border-[#101010] h-full flex flex-col justify-between">
                      <div>
                        <div className="text-[#101010] font-bold text-3xl mb-3">03</div>
                        <h4 className="text-xl font-bold text-darker mb-3">{t('Fast Execution')}</h4>
                        <p className="text-sm/relaxed text-body">
                          {t('Aprovisionamento direto com fabricantes Tier-1, equipas de montagem certificadas e comissionamento sem atrasos.')}
                        </p>
                      </div>
                    </div>

                    <div className="reveal-item p-8 bg-white shadow-md rounded-2xl border-b-4 border-[#101010] h-full flex flex-col justify-between">
                      <div>
                        <div className="text-[#101010] font-bold text-3xl mb-3">04</div>
                        <h4 className="text-xl font-bold text-darker mb-3">{t('Strong Engineering Team')}</h4>
                        <p className="text-sm/relaxed text-body">
                          {t('Engenheiros eletrotécnicos e técnicos de campo baseados em Maputo fornecendo monitorização SCADA e manutenção preventiva contínua.')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECÇÃO CTA FINAL (BANNER DESTACADO COM IMAGEM DE FUNDO E OVERLAY SUAVE) */}
            <section className="relative w-full py-16 lg:py-20 xl:py-24 bg-white">
              <div className="section-content relative">
                <div className="container">
                  <div className="reveal-item reveal-from-bottom">
                    <div className="relative overflow-hidden rounded-[1.75rem] p-10 sm:p-14 md:p-16 lg:p-20 shadow-2xl border border-white/10 flex flex-col items-center text-center">
                      {/* Background Image */}
                      <img
                        src={sectionImages.homeCtaBanner || "/lecasu/hero-energy-v2.jpg"}
                        alt="Solar Energy Infrastructure"
                        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                      />
                      {/* Overlay Suave Equilibrado */}
                      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-[#0a0a0a]/70 to-[#0a0a0a]/85 backdrop-blur-[1px] pointer-events-none"></div>

                      {/* Conteúdo Centralizado */}
                      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold tracking-widest mb-4">
                          {lang === 'pt' ? 'Soluções energéticas' : 'Energy solutions'}
                        </span>
                        <h2 className="text-white font-bold text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] leading-[1.2] drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
                          {lang === 'pt' ? 'Inteligentes e Fiáveis' : 'Smart & Reliable'}
                        </h2>
                        <div className="mt-8 sm:mt-10 flex justify-center">
                          <a
                            href="https://simulador.lecasu.co.mz/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative inline-flex items-center justify-center p-[2px] rounded-full overflow-hidden group/cta shadow-sm hover:shadow transition-all cursor-pointer select-none active:scale-[0.98]"
                          >
                            {/* Feixe de luz animado caminhando na borda */}
                            <span
                              aria-hidden="true"
                              className="absolute inset-[-150%] m-auto aspect-square w-[350%] animate-border-beam bg-[conic-gradient(from_0deg,transparent_0_65%,rgba(255,255,255,0.3)_72%,#ffffff_82%,#ffffff_91%,#ffffff_96%,transparent_100%)] pointer-events-none"
                            />
                            <span className="relative z-10 inline-flex shrink-0 items-center justify-center whitespace-nowrap bg-white text-[#101010] hover:bg-[#E9E9E9] h-12 lg:h-14 gap-3.5 rounded-full pl-8 pr-2.5 sm:pr-3 text-sm lg:text-base font-semibold tracking-[0.5px] transition-colors">
                              <span>{t('Request a Proposal')}</span>
                              <span className="size-8 sm:size-9 rounded-full bg-black flex items-center justify-center text-white shrink-0 shadow-xs transition-transform group-hover/cta:translate-x-0.5">
                                <svg
                                  className="size-4"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2.5}
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                </svg>
                              </span>
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <DynamicSections pageKey="home" onNavigate={navigateTo} />
          </main>
        </div>
      )}

      {/* 3. FOOTER (COMMON ACROSS ALL PAGES) */}
      <footer id="footer" className="relative w-full bg-darker">
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-gradient-to-r from-darker to-dark"></div>

        <div className="relative py-10 md:py-15">
          <div className="container">
            <div className="justify-between row">
              <div className="lg:column-4 me-auto">
                <div className="reveal-item reveal-delay-100 flex flex-col h-full">
                  <button onClick={() => navigateTo('home')} className="group flex items-center gap-2.5 shrink-0 text-left cursor-pointer" aria-label="home">
                    <img alt="LECASU" width={302} height={72} className="w-auto h-10" src="/lecasu/lecasu-logo.png" />
                  </button>
                  <p className="mt-4 text-base/relaxed text-white/80 max-w-sm">
                    {t('LECASU delivers resilient solar and hybrid energy infrastructure engineered for African conditions. Turnkey EPC, C&I solar, microgrids, and 24/7 telemetry monitoring across Mozambique.')}
                  </p>
                  <ul className="flex flex-wrap gap-4 pt-7 mt-auto">
                    <li>
                      <a href="https://web.facebook.com/lecasueletrica/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center transition-colors border rounded-full group size-10 border-white/70 hover:border-primary">
                        <svg viewBox="0 0 24 24" className="transition-colors size-5 fill-white/70 group-hover:fill-primary">
                          <path d="M13.572 22v-7.030h2.344l0.446-2.909h-2.79v-1.888c-0.004-0.039-0.006-0.084-0.006-0.13 0-0.803 0.651-1.454 1.454-1.454 0.068 0 0.134 0.005 0.199 0.014l-0.008-0.001h1.268v-2.475c-0.669-0.114-1.448-0.185-2.241-0.196l-0.011-0c-0.081-0.007-0.175-0.010-0.27-0.010-1.961 0-3.55 1.589-3.55 3.55 0 0.132 0.007 0.263 0.021 0.391l-0.001-0.016v2.216h-2.556v2.909h2.556v7.030c-4.839-0.787-8.489-4.936-8.489-9.937 0-5.556 4.504-10.061 10.061-10.061s10.061 4.504 10.061 10.061c0 5.001-3.65 9.151-8.431 9.93l-0.058 0.008z"></path>
                        </svg>
                      </a>
                    </li>
                    <li>
                      <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center transition-colors border rounded-full group size-10 border-white/70 hover:border-primary">
                        <svg viewBox="0 0 24 24" className="transition-colors size-5 fill-white/70 group-hover:fill-primary">
                          <path d="M21 6v12c0 1.657-1.343 3-3 3v0h-12c-1.657 0-3-1.343-3-3v0-12c0-1.657 1.343-3 3-3v0h12c1.657 0 3 1.343 3 3v0zM18.429 8.015c-0.443 0.2-0.956 0.344-1.494 0.407l-0.025 0.002c0.544-0.327 0.954-0.832 1.152-1.432l0.005-0.019c-0.481 0.291-1.041 0.512-1.639 0.63l-0.033 0.005c-0.483-0.512-1.166-0.831-1.923-0.831-1.459 0-2.641 1.182-2.641 2.641 0 0.212 0.025 0.418 0.072 0.615l-0.004-0.018c-2.196-0.114-4.127-1.158-5.422-2.743l-0.011-0.013c-0.225 0.377-0.358 0.831-0.358 1.316 0 0.005 0 0.010 0 0.015v-0.001 0.003c0.051 0.897 0.497 1.68 1.166 2.185l0.007 0.005c-0.439-0.016-0.847-0.138-1.202-0.34l0.013 0.007v0.032c0 0.002 0 0.004 0 0.005 0 1.269 0.897 2.329 2.092 2.58l0.017 0.003c-0.212 0.057-0.456 0.089-0.707 0.089-0.17 0-0.337-0.015-0.5-0.044l0.017 0.003c0.348 1.055 1.315 1.806 2.46 1.828l0.003 0c-0.889 0.701-2.025 1.125-3.261 1.125-0.003 0-0.007 0-0.010 0h0.001c-0.012 0-0.026 0-0.040 0-0.209 0-0.416-0.012-0.62-0.035l0.025 0.002c1.143 0.74 2.54 1.181 4.040 1.181 4.142 0 7.499-3.355 7.503-7.496v-0c0-0.113 0-0.229-0.008-0.342 0.518-0.38 0.956-0.833 1.31-1.347l0.012-0.019z"></path>
                        </svg>
                      </a>
                    </li>
                    <li>
                      <a href="https://www.linkedin.com/company/lecasu-lda/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center transition-colors border rounded-full group size-10 border-white/70 hover:border-primary">
                        <svg viewBox="0 0 24 24" className="transition-colors size-5 fill-white/70 group-hover:fill-primary">
                          <path d="M8.658 7.099c0-0.854-0.693-1.547-1.547-1.547s-1.547 0.693-1.547 1.547c0 0.854 0.693 1.547 1.547 1.547v0c0.853-0.002 1.545-0.693 1.547-1.547v-0zM8.449 18.409v-8.588h-2.672v8.588h2.672zM18.445 13.701c0-2.314-0.502-4.095-3.203-4.095-0.031-0.001-0.067-0.002-0.104-0.002-1.027 0-1.926 0.552-2.415 1.375l-0.007 0.013h-0.037v-1.172h-2.559v8.588h2.669v-4.249c0-1.122 0.213-2.207 1.604-2.207 1.366 0 1.386 1.282 1.386 2.277v4.179h2.667zM6 3h12c1.657 0 3 1.343 3 3v0 12c0 1.657-1.343 3-3 3v0h-12c-1.657 0-3-1.343-3-3v0-12c0-1.657 1.343-3 3-3v0z"></path>
                        </svg>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="md:column-6 lg:column-4">
                <div className="reveal-item reveal-delay-150">
                  <div className="text-xl/8 font-bold text-white mb-6">{t('Contact Info')}</div>
                  <ul className="flex flex-col gap-4">
                    <li className="flex gap-2.5">
                      <svg viewBox="0 0 24 24" className="fill-primary size-5 mt-1.25 shrink-0">
                        <path d="M20 3h-16c-1.656 0.002-2.998 1.344-3 3v12c0.002 1.656 1.344 2.998 3 3h16c1.656-0.002 2.998-1.344 3-3v-12c-0.002-1.656-1.344-2.998-3-3h-0zM4 5h16c0.388 0.003 0.722 0.228 0.883 0.553l0.003 0.006-8.886 6.22-8.886-6.22c0.164-0.332 0.498-0.556 0.886-0.559h0zM20 19h-16c-0.552-0.001-0.999-0.448-1-1v-10.079l8.427 5.899c0.16 0.113 0.359 0.181 0.573 0.181s0.413-0.068 0.576-0.183l-0.003 0.002 8.427-5.899v10.079c-0.001 0.552-0.448 0.999-1 1h-0z"></path>
                      </svg>
                      <a className="text-lg/7.5 text-white/80 hover:text-primary transition-colors" href={`mailto:${contacts.email}`}>
                        {contacts.email}
                      </a>
                    </li>
                    <li className="flex gap-2.5">
                      <svg viewBox="0 0 24 24" className="fill-primary size-5 mt-1.25 shrink-0">
                        <path d="M19.17 22.035c-0.070 0-0.149-0.004-0.228-0.011-3.109-0.347-5.917-1.394-8.341-2.98l0.073 0.045c-2.32-1.495-4.236-3.413-5.685-5.659l-0.045-0.074c-1.542-2.354-2.588-5.166-2.922-8.192l-0.008-0.085c-0.008-0.080-0.013-0.174-0.013-0.268 0-1.463 1.118-2.664 2.546-2.798l0.011-0.001c0.083-0.008 0.167-0.012 0.251-0.012h2.743c1.427 0.004 2.604 1.072 2.778 2.452l0.001 0.014c0.141 0.882 0.347 1.664 0.619 2.414l-0.029-0.091 0.031 0.098c0.084 0.254 0.132 0.547 0.132 0.852 0 0.77-0.31 1.468-0.813 1.975l0-0-0.6 0.599c1.055 1.619 2.397 2.96 3.964 3.984l0.052 0.032 0.595-0.595c0.509-0.504 1.209-0.815 1.982-0.815 0.353 0 0.69 0.065 1.001 0.183l-0.019-0.006c0.672 0.26 1.457 0.463 2.271 0.575l0.056 0.006c1.378 0.195 2.427 1.368 2.427 2.785 0 0.019-0 0.038-0.001 0.057l0-0.003v2.704c0 0.002 0 0.004 0 0.005 0 1.548-1.251 2.804-2.798 2.812h-0.001zM7.542 4h-2.733c-0.248 0.006-0.468 0.117-0.619 0.29l-0.001 0.001c-0.117 0.139-0.188 0.32-0.188 0.517 0 0.026 0.001 0.052 0.004 0.078l-0-0.003c0.308 2.779 1.243 5.29 2.661 7.457l-0.040-0.065c1.337 2.077 3.052 3.793 5.062 5.091l0.066 0.040c2.099 1.378 4.606 2.315 7.305 2.621l0.078 0.007c0.012 0.001 0.026 0.001 0.041 0.001 0.451 0 0.818-0.363 0.824-0.813v-2.744c0-0.006 0-0.013 0-0.020 0-0.407-0.301-0.744-0.692-0.801l-0.004-0.001c-1.030-0.14-1.96-0.381-2.843-0.718l0.087 0.029c-0.085-0.034-0.184-0.053-0.287-0.053-0.22 0-0.42 0.089-0.565 0.233l-1.148 1.148c-0.181 0.181-0.431 0.293-0.707 0.293-0.182 0-0.352-0.048-0.499-0.133l0.005 0.003c-2.435-1.402-4.403-3.37-5.765-5.73l-0.040-0.075c-0.082-0.142-0.131-0.313-0.131-0.494 0-0.276 0.112-0.526 0.293-0.707l1.149-1.149c0.143-0.146 0.231-0.345 0.231-0.566 0-0.088-0.014-0.172-0.040-0.251l0.002 0.006-0.030-0.095c-0.28-0.764-0.513-1.669-0.658-2.603l-0.011-0.083c-0.052-0.403-0.392-0.711-0.805-0.711-0 0-0 0-0 0v0zM17.85 10.718c-0.484-0.001-0.887-0.345-0.979-0.802l-0.001-0.006c-0.28-1.417-1.379-2.516-2.773-2.792l-0.022-0.004c-0.464-0.093-0.809-0.497-0.809-0.982 0-0.552 0.448-1 1-1 0.068 0 0.134 0.007 0.197 0.019l-0.006-0.001c2.218 0.438 3.938 2.158 4.37 4.341l0.006 0.035c0.012 0.058 0.018 0.124 0.018 0.191 0 0.552-0.448 1-1 1-0 0-0.001 0-0.001 0h0zM21.481 10.708c-0.513-0.001-0.935-0.387-0.993-0.884l-0-0.005c-0.371-3.336-2.996-5.958-6.301-6.322l-0.032-0.003c-0.503-0.058-0.89-0.481-0.89-0.995 0-0.038 0.002-0.076 0.006-0.113l-0 0.005c0.064-0.503 0.489-0.889 1.005-0.889 0.035 0 0.070 0.002 0.104 0.005l-0.004-0c4.268 0.469 7.626 3.824 8.097 8.050l0.004 0.041c0.004 0.033 0.006 0.072 0.006 0.111 0 0.513-0.386 0.936-0.884 0.994l-0.005 0c-0.033 0.004-0.070 0.006-0.108 0.006-0.001 0-0.003 0-0.004 0h0z"></path>
                      </svg>
                      <a className="text-lg/7.5 text-white/80 hover:text-primary transition-colors" href={`tel:${contacts.phone.replace(/\s+/g, '')}`}>
                        {contacts.phone}
                      </a>
                    </li>
                    <li className="flex gap-2.5">
                      <svg viewBox="0 0 24 24" className="fill-primary size-5 mt-1.25 shrink-0">
                        <path d="M21.369 18.341c-0.463-1.59-1.124-2.978-1.971-4.23l0.034 0.053c-0.399-0.756-0.948-1.384-1.611-1.861l-0.016-0.011c0.475-0.932 0.762-2.030 0.784-3.193l0-0.007c0-0.016 0-0.036 0-0.055 0-3.654-2.941-6.62-6.585-6.661l-0.004-0c-3.648 0.041-6.589 3.007-6.589 6.661 0 0.019 0 0.039 0 0.058l-0-0.003c0.022 1.169 0.309 2.266 0.803 3.241l-0.020-0.043c-0.673 0.479-1.216 1.097-1.595 1.816l-0.014 0.028c-0.744 1.141-1.387 2.453-1.866 3.843l-0.038 0.126c-0.049 0.189-0.077 0.406-0.077 0.63 0 0.614 0.212 1.179 0.567 1.625l-0.004-0.005c0.489 0.625 1.243 1.023 2.091 1.023 0.002 0 0.005 0 0.007 0h13.49c0.001 0 0.002 0 0.002 0 0.827 0 1.567-0.375 2.058-0.964l0.003-0.004c0.367-0.434 0.59-1 0.59-1.618 0-0.158-0.015-0.313-0.043-0.463l0.002 0.016zM12 4.375c2.543 0.039 4.589 2.11 4.589 4.658 0 0.020-0 0.040-0 0.061l0-0.003c0 3.081-3.251 5.956-4.589 7.009-1.338-1.053-4.589-3.928-4.589-7.009-0-0.017-0-0.037-0-0.058 0-2.549 2.046-4.619 4.586-4.658l0.004-0zM19.282 19.128c-0.127 0.15-0.315 0.246-0.526 0.247h-13.491c-0.212-0-0.401-0.1-0.522-0.254l-0.001-0.001c-0.085-0.105-0.137-0.24-0.137-0.387 0-0.053 0.007-0.105 0.019-0.154l-0.001 0.004c0.473-1.32 1.045-2.46 1.734-3.516l-0.039 0.064c0.232-0.438 0.528-0.809 0.882-1.115l0.005-0.004c1.196 1.613 2.593 2.989 4.175 4.125l0.056 0.038c0.158 0.109 0.353 0.174 0.564 0.174s0.406-0.065 0.567-0.176l-0.003 0.002c1.637-1.173 3.033-2.547 4.192-4.108l0.036-0.050c0.372 0.324 0.68 0.71 0.91 1.144l0.010 0.022c0.692 1.014 1.266 2.182 1.664 3.43l0.026 0.095c0.005 0.026 0.007 0.056 0.007 0.086 0 0.129-0.048 0.246-0.127 0.336l0-0.001zM14.75 9c0-1.519-1.231-2.75-2.75-2.75s-2.75 1.231-2.75 2.75c0 1.519 1.231 2.75 2.75 2.75v0c1.518-0.002 2.748-1.232 2.75-2.75v-0zM10.75 9c0-0.69 0.56-1.25 1.25-1.25s1.25 0.56 1.25 1.25c0 0.69-0.56 1.25-1.25 1.25v0c-0.69-0.001-1.249-0.56-1.25-1.25v-0z"></path>
                      </svg>
                      <a className="text-lg/7.5 text-white/80 hover:text-primary transition-colors inline-block" href="https://maps.google.com/?q=-25.9629144,32.4168674" target="_blank" rel="noopener noreferrer">
                        <span>{contacts.address}</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="sm:column-6 md:column-3 lg:column-2">
                <div className="reveal-item reveal-delay-200">
                  <div className="text-xl/8 font-bold text-white mb-6">{t('Quick Links')}</div>
                  <ul className="flex flex-col gap-4">
                    <li><button onClick={() => navigateTo('home')} className="text-lg/7.5 text-white/80 hover:text-primary transition-colors text-left cursor-pointer">{t('Home')}</button></li>
                    <li><button onClick={() => navigateTo('about')} className="text-lg/7.5 text-white/80 hover:text-primary transition-colors text-left cursor-pointer">{t('About')}</button></li>
                    <li><button onClick={() => navigateTo('service')} className="text-lg/7.5 text-white/80 hover:text-primary transition-colors text-left cursor-pointer">{t('Services')}</button></li>
                    <li><button onClick={() => navigateTo('project')} className="text-lg/7.5 text-white/80 hover:text-primary transition-colors text-left cursor-pointer">{t('Projects')}</button></li>
                    <li><button onClick={() => navigateTo('contact')} className="text-lg/7.5 text-white/80 hover:text-primary transition-colors text-left cursor-pointer">{t('Contact')}</button></li>
                  </ul>
                </div>
              </div>

              <div className="sm:column-6 md:column-3 lg:column-2">
                <div className="reveal-item reveal-delay-250">
                  <div className="text-xl/8 font-bold text-white mb-6">{t('Working Hours')}</div>
                  <ul className="flex flex-col gap-4 text-lg/7.5 text-white/80">
                    <li>
                      <span className="block text-sm text-white/50">{t('Mon – Fri')}</span>
                      <span>08:00 – 17:30</span>
                    </li>
                    <li>
                      <span className="block text-sm text-white/50">{t('Sat – Sun')}</span>
                      <span>{t('Closed')}</span>
                    </li>
                    <li>
                      <a
                        href="https://simulador.lecasu.co.mz"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline font-medium"
                      >
                        {t('Solar Simulator →')}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="py-5 border-t border-white/16">
          <div className="container">
            <div className="reveal-fade reveal-delay-100 flex flex-col lg:flex-row items-center flex-wrap gap-x-10 gap-y-2 justify-between">
              <p className="text-lg/normal text-white/70">
                {footer.copyright[lang]}
              </p>
              <ul className="flex gap-y-2 gap-x-6 items-center">
                <li><button onClick={() => navigateTo('about')} className="text-lg/normal text-white/70 hover:text-primary transition-colors cursor-pointer">{t('Terms and Conditions')}</button></li>
                <li><button onClick={() => navigateTo('about')} className="text-lg/normal text-white/70 hover:text-primary transition-colors cursor-pointer">{t('Privacy Policy')}</button></li>
                <li><button onClick={() => navigateTo('admin')} className="text-xs text-white/30 hover:text-[#FF8200] transition-colors cursor-pointer uppercase tracking-wider" title="Área Reservada CMS">CMS</button></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

      {/* 4. QUOTE MODAL (Interactive for all Quote buttons) */}
      {quoteModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="relative w-full max-w-lg bg-white rounded-2xl p-8 shadow-2xl border border-gray-100 text-darker">
            <button
              onClick={() => setQuoteModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-darker text-2xl font-bold cursor-pointer"
            >
              &times;
            </button>
            <div className="mb-6">
              <span className="text-primary font-bold text-xs tracking-wider">{t('Fast & Free')}</span>
              <h3 className="text-2xl font-bold text-darker mt-1">{t('Request a Project Proposal')}</h3>
              <p className="text-sm text-body mt-1">{t('Our engineers will calculate your custom savings in less than 24 hours.')}</p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(lang === 'pt' ? 'Obrigado! O seu pedido de proposta foi recebido com sucesso. A nossa equipa entrará em contacto brevemente.' : 'Thank you! Your quote request has been received. Our team will contact you shortly.');
                setQuoteModalOpen(false);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-darker mb-1">{t('Full Name')}</label>
                <input
                  type="text"
                  required
                  placeholder={lang === 'pt' ? 'ex. João Silva' : 'e.g. John Doe'}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-darker mb-1">{t('Email Address')}</label>
                <input
                  type="email"
                  required
                  placeholder="empresa@exemplo.co.mz"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-darker mb-1">{t('Phone Number')}</label>
                <input
                  type="tel"
                  required
                  placeholder="+258 85 550 0255"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-darker mb-1">{t('System Type')}</label>
                <select className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-primary bg-white">
                  <option>{t('EPC (Engineering, Procurement & Construction)')}</option>
                  <option>{t('Hybrid Systems (Solar + Battery + Diesel)')}</option>
                  <option>{t('Energy-as-a-Service (PPA — Zero Capex)')}</option>
                  <option>{t('Commercial & Industrial (C&I) Rooftops')}</option>
                  <option>{t('Off-Grid & Rural Solar Micro-Grids')}</option>
                  <option>{t('Operations & Maintenance (O&M)')}</option>
                </select>
              </div>
              <button
                type="submit"
                className="group/button w-full py-2.5 sm:py-3 rounded-full bg-primary hover:bg-primary-dark text-white font-semibold text-sm transition-all duration-300 shadow-md cursor-pointer tracking-wider flex items-center justify-center gap-3 pl-6 pr-2 sm:pr-2.5"
              >
                <span>{t('Submit Request')}</span>
                <span className="size-8 rounded-full bg-black flex items-center justify-center text-white shrink-0 shadow-xs transition-transform group-hover/button:translate-x-0.5">
                  <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
