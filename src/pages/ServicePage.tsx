import { useLanguage } from '../i18n/LanguageContext';
import { useSiteContent } from '../context/ContentContext';
import { DynamicSections } from '../components/DynamicSections';

interface ServicePageProps {
  onNavigate: (page: string, context?: string) => void;
  onOpenQuote?: () => void;
}

export function ServicePage({ onNavigate, onOpenQuote }: ServicePageProps) {
  void onOpenQuote;
  const { lang, t } = useLanguage();
  const { banners, servicesMap } = useSiteContent();

  const energyServiceIds = [
    'energia-solar',
    'sistemas-hibridos',
    'armazenamento',
    'mini-redes',
    'eficiencia-energetica'
  ];

  const engineeringServiceIds = [
    'engenharia-electrica',
    'instalacoes-especiais',
    'automacao-controlo',
    'infraestruturas-criticas',
    'data-centers',
    'manutencao-assistencia'
  ];

  const energyServices = energyServiceIds.map((id) => servicesMap[id]).filter(Boolean);
  const engineeringServices = engineeringServiceIds.map((id) => servicesMap[id]).filter(Boolean);

  return (
    <div className="bg-white min-h-screen">
      {/* Subpage Header Banner */}
      <header className="relative flex flex-col pt-[var(--menubar-height)] bg-[#101010] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            alt="Page Header Background"
            width={1920}
            height={936}
            className="object-cover object-top w-full h-full"
            src={banners.services || "/lecasu/hero-energy-v2.jpg"}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#101010]/55 via-[#101010]/40 to-[#101010]/70"></div>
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
                        className="transition-colors text-base text-white/70 hover:text-white cursor-pointer"
                      >
                        {t('Home')}
                      </button>
                    </li>
                    <li className="text-white/40 text-sm">/</li>
                    <li className="inline-flex items-center gap-1">
                      <span className="font-medium text-sm text-[#FF8200]">{t('Our Services')}</span>
                    </li>
                  </ol>
                </nav>
              </div>
              <h1 className="text-3xl font-bold text-center text-white md:text-5xl lg:text-6xl leading-[1.1]">
                {t('Our Services')}
              </h1>
              <p className="text-base lg:text-lg text-white/80 max-w-2xl leading-relaxed">
                {lang === 'pt'
                  ? 'Soluções integradas de energia e engenharia técnica desenvolvidas à medida das necessidades de cada cliente.'
                  : 'Integrated energy and technical engineering solutions delivered to meet the specific requirements of every client.'}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative flex flex-col justify-between overflow-x-hidden bg-white">
        {/* ÁREA 1: ENERGY SOLUTIONS */}
        <section className="relative w-full pt-16 lg:pt-24 pb-12 bg-white">
          <div className="container">
            {/* Cabeçalho da Área 1 */}
            <div className="mb-10 pb-5 border-b border-[#E9E9E9]">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#101010]">
                {lang === 'pt' ? 'Soluções de Energia' : 'Energy Solutions'}
              </h2>
            </div>

            {/* Grelha de 3 cards por linha sem hover agressivo */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {energyServices.map((svc) => (
                <div
                  key={svc.id}
                  className="rounded-[10px] border border-[#E9E9E9] bg-white p-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex flex-col justify-between"
                >
                  <div>
                    {/* Imagem do Serviço */}
                    <div className="relative aspect-[16/10] w-full rounded-[8px] overflow-hidden bg-gray-100 mb-4">
                      <img
                        src={svc.image}
                        alt={svc.title[lang]}
                        className="w-full h-full object-cover object-center"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#101010]/80 backdrop-blur-md text-white text-[10px] font-semibold tracking-wider">
                        LECASU
                      </span>
                    </div>

                    {/* Título do Serviço */}
                    <div className="px-2 pb-2">
                      <h3 className="text-xl font-bold text-[#101010]">
                        {svc.title[lang]}
                      </h3>
                    </div>

                    {/* Descrição do Serviço em 1 Parágrafo */}
                    <div className="px-2 pb-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
                      <p>{svc.shortDescription[lang][0]}</p>
                    </div>
                  </div>

                  {/* Botão de Acção: Ver mais */}
                  <div className="p-2 pt-3 border-t border-[#E9E9E9]/60">
                    <button
                      type="button"
                      onClick={() => onNavigate('service-detail', svc.id)}
                      className="w-full py-2.5 px-4 rounded-[10px] bg-[#101010] text-white text-xs font-semibold hover:bg-[#FF8200] transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>{lang === 'pt' ? 'Ver mais' : 'View more'}</span>
                      <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ÁREA 2: ENGINEERING SOLUTIONS */}
        <section className="relative w-full pt-12 lg:pt-16 pb-20 lg:pb-28 bg-[#FAFAFA] border-t border-[#E9E9E9]">
          <div className="container">
            {/* Cabeçalho da Área 2 */}
            <div className="mb-10 pb-5 border-b border-[#E9E9E9]">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#101010]">
                {lang === 'pt' ? 'Soluções de Engenharia' : 'Engineering Solutions'}
              </h2>
            </div>

            {/* Grelha de 3 cards por linha sem hover agressivo */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {engineeringServices.map((svc) => (
                <div
                  key={svc.id}
                  className="rounded-[10px] border border-[#E9E9E9] bg-white p-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex flex-col justify-between"
                >
                  <div>
                    {/* Imagem do Serviço */}
                    <div className="relative aspect-[16/10] w-full rounded-[8px] overflow-hidden bg-gray-100 mb-4">
                      <img
                        src={svc.image}
                        alt={svc.title[lang]}
                        className="w-full h-full object-cover object-center"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#101010]/80 backdrop-blur-md text-white text-[10px] font-semibold tracking-wider">
                        LECASU
                      </span>
                    </div>

                    {/* Título do Serviço */}
                    <div className="px-2 pb-2">
                      <h3 className="text-xl font-bold text-[#101010]">
                        {svc.title[lang]}
                      </h3>
                    </div>

                    {/* Descrição do Serviço em 1 Parágrafo */}
                    <div className="px-2 pb-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
                      <p>{svc.shortDescription[lang][0]}</p>
                    </div>
                  </div>

                  {/* Botão de Acção: Ver mais */}
                  <div className="p-2 pt-3 border-t border-[#E9E9E9]/60">
                    <button
                      type="button"
                      onClick={() => onNavigate('service-detail', svc.id)}
                      className="w-full py-2.5 px-4 rounded-[10px] bg-[#101010] text-white text-xs font-semibold hover:bg-[#0F294A] transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>{lang === 'pt' ? 'Ver mais' : 'View more'}</span>
                      <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Processo de Engenharia */}
        <section className="relative w-full py-16 lg:py-20 bg-white border-t border-[#E9E9E9]">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#101010] mb-3">
                {lang === 'pt' ? 'Processo de Engenharia LECASU' : 'The LECASU Engineering Process'}
              </h2>
              <p className="text-sm text-gray-500">
                {lang === 'pt'
                  ? 'Abordagem metódica e rigorosa desde o primeiro levantamento técnico até ao comissionamento e suporte contínuo.'
                  : 'A structured, rigorous approach from initial technical audit to commissioning and long-term support.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl border border-[#E9E9E9] bg-white text-center">
                <div className="mb-4 size-12 rounded-full bg-[#FF8200]/10 text-[#FF8200] text-base font-bold flex justify-center items-center mx-auto">
                  01
                </div>
                <h3 className="font-bold text-base text-[#101010] mb-2">{t('Free Site Analysis')}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {t('Expert evaluation of your energy needs and site potential.')}
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-[#E9E9E9] bg-white text-center">
                <div className="mb-4 size-12 rounded-full bg-[#FF8200]/10 text-[#FF8200] text-base font-bold flex justify-center items-center mx-auto">
                  02
                </div>
                <h3 className="font-bold text-base text-[#101010] mb-2">{t('Custom 3D Engineering')}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {t('Precision engineering blueprints tailored to your property.')}
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-[#E9E9E9] bg-white text-center">
                <div className="mb-4 size-12 rounded-full bg-[#FF8200]/10 text-[#FF8200] text-base font-bold flex justify-center items-center mx-auto">
                  03
                </div>
                <h3 className="font-bold text-base text-[#101010] mb-2">{t('Flawless Installation')}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {t('Rapid, clean deployment by our certified master technicians.')}
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-[#E9E9E9] bg-white text-center">
                <div className="mb-4 size-12 rounded-full bg-[#FF8200]/10 text-[#FF8200] text-base font-bold flex justify-center items-center mx-auto">
                  04
                </div>
                <h3 className="font-bold text-base text-[#101010] mb-2">{t('Grid Activation')}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {t('We handle the utility company grid connection and activate.')}
                </p>
              </div>
            </div>
          </div>
        </section>
        <DynamicSections pageKey="services" onNavigate={onNavigate} />
      </main>
    </div>
  );
}
