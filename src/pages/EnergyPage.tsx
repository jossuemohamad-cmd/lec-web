import { useLanguage } from '../i18n/LanguageContext';
import { useSiteContent } from '../context/ContentContext';
import { DynamicSections } from '../components/DynamicSections';

interface EnergyPageProps {
  onNavigate: (page: string, context?: string) => void;
  onOpenQuote?: () => void;
}

export function EnergyPage({ onNavigate, onOpenQuote }: EnergyPageProps) {
  void onOpenQuote;
  const { lang, t } = useLanguage();
  const { banners, pages, servicesMap } = useSiteContent();

  const energyServiceIds = [
    'energia-solar',
    'sistemas-hibridos',
    'armazenamento',
    'mini-redes',
    'eficiencia-energetica'
  ];

  const energyServices = energyServiceIds.map((id) => servicesMap[id]).filter(Boolean);

  return (
    <div className="bg-white min-h-screen">
      {/* Subpage Header Banner */}
      <header className="relative flex flex-col pt-[var(--menubar-height)] bg-[#151515] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            alt="Page Header Background"
            width={1920}
            height={936}
            className="object-cover object-top w-full h-full"
            src={banners.energy || "/lecasu/hero-energy-v2.jpg"}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#151515]/65 via-[#151515]/45 to-[#151515]/80"></div>
        </div>
        <div className="relative z-10 py-12 lg:py-20 xl:py-26">
          <div className="container">
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <div>
                <nav aria-label="breadcrumb">
                  <ol className="flex flex-wrap items-center gap-2.5 text-sm text-white/70">
                    <li className="inline-flex items-center gap-1">
                      <button
                        onClick={() => onNavigate('home')}
                        className="transition-colors text-base text-white/70 hover:text-[#FFAA42] cursor-pointer"
                      >
                        {t('Home')}
                      </button>
                    </li>
                    <li className="text-white/40 text-sm">/</li>
                    <li className="inline-flex items-center gap-1">
                      <span className="font-semibold text-sm text-[#FFAA42]">{lang === 'pt' ? 'Energia' : 'Energy'}</span>
                    </li>
                  </ol>
                </nav>
              </div>
              <h1 className="text-3xl font-bold text-center text-white md:text-5xl lg:text-6xl leading-[1.1]">
                {lang === 'pt' ? pages.energy.title.pt : pages.energy.title.en}
              </h1>
              <div className="w-16 h-1 bg-[#FF8200] rounded-full mx-auto"></div>
              <p className="text-base lg:text-lg text-white/85 max-w-2xl leading-relaxed">
                {lang === 'pt' ? pages.energy.subtitle.pt : pages.energy.subtitle.en}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative flex flex-col justify-between overflow-x-hidden bg-white">
        <section className="relative w-full pt-16 lg:pt-24 pb-20 lg:pb-28 bg-white">
          <div className="container">
            {/* Secção Título com Enquadramento Limpo */}
            <div className="mb-12 pb-5 border-b border-[#E9E9E9] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#151515]">
                  {lang === 'pt' ? 'Soluções de Energia' : 'Energy Solutions'}
                </h2>
                <div className="w-12 h-1 bg-[#FF8200] rounded-full mt-3"></div>
              </div>
              <span className="text-xs sm:text-sm font-medium text-[#151515]/60">
                {lang === 'pt' ? '5 serviços especializados' : '5 specialized services'}
              </span>
            </div>

            {/* Grelha de 3 cards por linha com paleta Energy Solutions (#FF8200, #FFAA42, #FFFFFF, #151515) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {energyServices.map((svc) => (
                <div
                  key={svc.id}
                  className="rounded-[10px] border border-[#E9E9E9] bg-white p-[10px] shadow-[0_4px_20px_rgba(21,21,21,0.04)] hover:shadow-[0_12px_36px_rgba(21,21,21,0.08)] hover:border-[#FFAA42]/60 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Imagem do Serviço */}
                    <div className="relative aspect-[16/10] w-full rounded-[8px] overflow-hidden bg-[#151515]/5 mb-4">
                      <img
                        src={svc.image}
                        alt={svc.title[lang]}
                        className="w-full h-full object-cover object-center"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#151515]/85 backdrop-blur-md text-white text-[10px] font-semibold tracking-wider border border-white/10">
                        LECASU
                      </span>
                    </div>

                    {/* Título do Serviço */}
                    <div className="px-2 pb-2">
                      <h3 className="text-xl font-bold text-[#151515] group-hover:text-[#FF8200] transition-colors">
                        {svc.title[lang]}
                      </h3>
                    </div>

                    {/* Descrição do Serviço em 1 Parágrafo */}
                    <div className="px-2 pb-4 text-xs sm:text-sm text-[#151515]/75 leading-relaxed">
                      <p>{svc.shortDescription[lang][0]}</p>
                    </div>
                  </div>

                  {/* Botão de Acção: Ver mais com Laranja Oficial (#FF8200) e Hover (#FFAA42) */}
                  <div className="p-2 pt-3 border-t border-[#E9E9E9]">
                    <button
                      type="button"
                      onClick={() => onNavigate('service-detail', svc.id)}
                      className="w-full py-2.5 px-4 rounded-[10px] bg-[#FF8200] text-white text-xs font-bold hover:bg-[#FFAA42] transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                    >
                      <span>{lang === 'pt' ? 'Ver mais' : 'View more'}</span>
                      <svg className="size-3.5 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <DynamicSections pageKey="energy" onNavigate={onNavigate} />
      </main>
    </div>
  );
}
