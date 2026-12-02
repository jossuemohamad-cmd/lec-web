import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { type ServiceItem } from '../data/servicesData';
import { useSiteContent } from '../context/ContentContext';

interface ServiceDetailPageProps {
  serviceId: string;
  onNavigate: (page: string, context?: string) => void;
  onOpenQuote?: () => void;
}

export function ServiceDetailPage({
  serviceId,
  onNavigate,
  onOpenQuote
}: ServiceDetailPageProps) {
  void onOpenQuote;
  const { lang, t } = useLanguage();
  const { servicesMap } = useSiteContent();

  // Fallback to 'energia-solar' if not found
  const service: ServiceItem = servicesMap[serviceId] || servicesMap['energia-solar'];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [serviceId]);

  const parentPage = service.divisionCode === '01' ? 'energy' : 'engineering';
  const parentTitle = service.divisionCode === '01'
    ? (lang === 'pt' ? 'Energia' : 'Energy')
    : (lang === 'pt' ? 'Engenharia' : 'Engineering');

  return (
    <div className="bg-white min-h-screen">
      {/* Subpage Header Banner */}
      <header className="relative flex flex-col pt-[var(--menubar-height)] bg-[#0f0f0f] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            alt={service.title[lang]}
            width={1920}
            height={936}
            className="object-cover object-center w-full h-full"
            src={service.image}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f]/80 via-[#0f0f0f]/60 to-[#0f0f0f]/90"></div>
        </div>

        <div className="relative z-10 py-12 lg:py-20 xl:py-24">
          <div className="container">
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <div>
                <nav aria-label="breadcrumb">
                  <ol className="flex flex-wrap items-center gap-2.5 text-sm text-white/70">
                    <li className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onNavigate('home')}
                        className="transition-colors text-base text-white/70 hover:text-white cursor-pointer"
                      >
                        {t('Home')}
                      </button>
                    </li>
                    <li className="inline-flex items-center gap-1 text-white/50">/</li>
                    <li className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onNavigate(parentPage)}
                        className="transition-colors text-base text-white/70 hover:text-white cursor-pointer"
                      >
                        {parentTitle}
                      </button>
                    </li>
                    <li className="inline-flex items-center gap-1 text-white/50">/</li>
                    <li className="inline-flex items-center gap-1 text-white font-medium">
                      {service.title[lang]}
                    </li>
                  </ol>
                </nav>
              </div>

              <h1 className="text-3xl font-bold text-center text-white md:text-5xl lg:text-6xl leading-[1.1] max-w-4xl">
                {service.title[lang]}
              </h1>

              <p className="text-base lg:text-lg text-white/80 max-w-3xl leading-relaxed">
                {service.shortDescription[lang][0]}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
        <main className="relative flex flex-col justify-between bg-white">
          <section className="relative w-full py-16 lg:py-24 bg-white">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative">
                  {/* Left Column: Technical Overview & Scope (8 Cols) */}
                  <div className="lg:col-span-8 flex flex-col gap-10">
                    {/* Visual Cover Container */}
                    <div className="relative aspect-[16/9] w-full rounded-[10px] overflow-hidden bg-gray-100 border border-[#E9E9E9] shadow-sm">
                      <img
                        src={service.image}
                        alt={service.title[lang]}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    {/* Visão Geral Técnica */}
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-bold text-[#101010] mb-4">
                        {lang === 'pt' ? 'Visão Geral' : 'Overview'}
                      </h2>
                      <p className="text-base text-gray-700 leading-relaxed mb-4">
                        {service.overview[lang]}
                      </p>
                      <p className="text-base text-gray-700 leading-relaxed">
                        {service.shortDescription[lang][1]}
                      </p>
                    </div>

                    {/* Âmbito de Actuação e Capacidades */}
                    <div className="p-6 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0]">
                      <h3 className="text-xl font-bold text-[#101010] mb-4">
                        {lang === 'pt' ? 'Âmbito Técnico e Capacidades LECASU' : 'Technical Scope & Capabilities'}
                      </h3>
                      <ul className="space-y-3">
                        {service.detailedScope[lang].map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="flex-shrink-0 size-5 rounded-full flex items-center justify-center text-white mt-0.5" style={{ backgroundColor: service.divisionColor }}>
                              <svg className="size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                              </svg>
                            </span>
                            <span className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Onde se Aplica / Aplicações Típicas */}
                    <div>
                      <h3 className="text-xl font-bold text-[#101010] mb-4">
                        {lang === 'pt' ? 'Sectores e Instalações Típicas' : 'Typical Applications & Sectors'}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.applications[lang].map((app, idx) => (
                          <div key={idx} className="flex items-center gap-2.5 p-3 rounded-[8px] bg-white border border-[#E9E9E9]">
                            <span className="size-2 rounded-full" style={{ backgroundColor: service.divisionColor }}></span>
                            <span className="text-sm font-medium text-gray-800">{app}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Normas Técnicas */}
                    <div>
                      <h3 className="text-lg font-bold text-[#101010] mb-3">
                        {lang === 'pt' ? 'Normas e Conformidade Técnica' : 'Standards & Regulatory Compliance'}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {service.standards.map((std, idx) => (
                          <span key={idx} className="px-3 py-1.5 rounded-[6px] bg-[#101010]/5 border border-[#E9E9E9] text-xs font-semibold text-[#101010]">
                            {std}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

              {/* Right Column: Specifications Sidebar (Sticky Scroll com espaçamento do menu) */}
              <div className="lg:col-span-4 lg:sticky lg:top-32 z-10">
                        {/* Card Ficha Técnica */}
                        <div className="rounded-[10px] border border-[#E9E9E9] bg-white p-6 shadow-sm">
                          <h3 className="text-lg font-bold text-[#101010] pb-3 border-b border-[#E9E9E9] mb-4">
                            {lang === 'pt' ? 'Ficha Técnica do Serviço' : 'Service Specifications'}
                          </h3>
                          <dl className="space-y-4">
                            {service.technicalSpecs.map((spec, idx) => (
                              <div key={idx} className="flex flex-col pb-3 border-b border-[#E9E9E9]/60 last:border-b-0 last:pb-0">
                                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                                  {spec.label[lang]}
                                </dt>
                                <dd className="text-sm font-bold text-[#101010]">
                                  {spec.value[lang]}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </main>
            </div>
            );
}
