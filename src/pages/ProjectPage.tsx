import { useLanguage } from '../i18n/LanguageContext';
import { useSiteContent } from '../context/ContentContext';

interface ProjectPageProps {
  onNavigate: (page: string, context?: string) => void;
  onOpenQuote?: () => void;
  onSelectProject?: (id: string) => void;
}

interface Project {
  id: string;
  title: string;
  tag: string;
  location: string;
  image: string;
  stat1Value: string;
  stat1Label: string;
  stat2Value: string;
  stat2Label: string;
  stat3Value: string;
  stat3Label: string;
}

export function ProjectPage({ onNavigate, onOpenQuote, onSelectProject }: ProjectPageProps) {
  void onOpenQuote;
  const { lang, t } = useLanguage();
  const { projects, banners } = useSiteContent();

  const handleProjectClick = (projectId: string) => {
    if (onSelectProject) {
      onSelectProject(projectId);
    } else {
      onNavigate('project-detail', projectId);
    }
  };

  const currentProjects: Project[] = projects.map((p) => ({
    id: p.id,
    title: p.title,
    tag: lang === 'pt' ? p.tag : p.tagEn,
    location: lang === 'pt' ? p.location : p.locationEn,
    image: p.coverImage,
    stat1Value: p.stat1Value,
    stat1Label: lang === 'pt' ? p.stat1Label : p.stat1LabelEn,
    stat2Value: p.stat2Value,
    stat2Label: lang === 'pt' ? p.stat2Label : p.stat2LabelEn,
    stat3Value: p.stat3Value,
    stat3Label: lang === 'pt' ? p.stat3Label : p.stat3LabelEn,
  }));

  return (
    <div>
      {/* Subpage Header Banner */}
      <header className="relative flex flex-col pt-[var(--menubar-height)] bg-[#0f0f0f] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            alt="Page Header Background"
            width={1920}
            height={936}
            className="object-cover object-top w-full h-full"
            src={banners.projects || "/lecasu/hero-energy-v2.jpg"}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f]/45 via-[#0f0f0f]/35 to-[#0f0f0f]/55"></div>
        </div>
        <div className="relative z-10 py-12 lg:py-20 xl:py-28">
          <div className="container">
            <div className="flex flex-col items-center justify-center gap-4">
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
                    <li className="text-white/90 text-sm">/</li>
                    <li className="inline-flex items-center gap-1">
                      <span className="font-normal text-sm text-white">{t('Projects')}</span>
                    </li>
                  </ol>
                </nav>
              </div>
              <h2 className="text-3xl font-bold text-center text-white md:text-4xl lg:text-5xl leading-[1.1] xl:text-6xl 2xl:text-[5rem]">
                {t('Projects')}
              </h2>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative flex flex-col justify-between overflow-x-hidden bg-white">
        <section className="relative w-full py-20 lg:py-24 xl:py-30 bg-white">
          <div className="section-head relative mb-10 xl:mb-15">
            <div className="container">
              <div className="justify-center text-center row">
                <div className="lg:column-8 xl:column-9 2xl:column-8">
                  <div className="reveal-item reveal-delay-100 2xl:px-8">
                    <p className="text-base xl:text-lg leading-relaxed text-body max-w-2xl mx-auto">
                      {t('Explore our featured installations across our international network, highlighting how our seamless technology delivers reliable power.')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="section-content relative">
            <div className="container">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {currentProjects.map((proj) => (
                  <div key={proj.id} className="w-full">
                    <div
                      onClick={() => handleProjectClick(proj.id)}
                      className="reveal-item relative rounded-[10px] overflow-hidden shadow-lg min-h-[460px] lg:min-h-[480px] w-full flex flex-col justify-end bg-darker cursor-pointer"
                    >
                      {/* Background Image formatted to 100% fill the card */}
                      <img
                        alt={proj.title}
                        className="absolute inset-0 w-full h-full object-cover object-center"
                        src={proj.image}
                      />
                      {/* Dark Gradient Overlay for consistent readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/65 to-black/20 pointer-events-none"></div>

                      {/* Content pinned to bottom with consistent height and padding */}
                      <div className="relative z-10 p-[10px] sm:p-[12px] flex flex-col justify-end w-full">
                        <div className="mb-2.5 flex items-center gap-2">
                          <span className="inline-block px-3 py-1 rounded-full bg-primary/25 border border-primary/40 text-primary-light text-xs font-semibold tracking-wider backdrop-blur-md">
                            {proj.tag}
                          </span>
                        </div>
                        <h3 className="text-xl lg:text-2xl leading-snug font-bold text-white mb-1 line-clamp-2">
                          {proj.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-white/75 mb-4 line-clamp-1">
                          {proj.location}
                        </p>
                        
                        {/* 3 Metric Stats with equal columns */}
                        <div className="pt-3.5 border-t border-white/20 grid grid-cols-3 gap-2">
                          <div>
                            <div className="text-sm lg:text-base font-bold text-white truncate">
                              {proj.stat1Value}
                            </div>
                            <div className="text-[10px] text-white/60 font-medium tracking-wider truncate">
                              {proj.stat1Label}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm lg:text-base font-bold text-white truncate">
                              {proj.stat2Value}
                            </div>
                            <div className="text-[10px] text-white/60 font-medium tracking-wider truncate">
                              {proj.stat2Label}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm lg:text-base font-bold text-white truncate">
                              {proj.stat3Value}
                            </div>
                            <div className="text-[10px] text-white/60 font-medium tracking-wider truncate">
                              {proj.stat3Label}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
