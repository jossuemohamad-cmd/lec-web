import { useLanguage } from '../i18n/LanguageContext';
import {
  useSiteContent,
  type DynamicPageKey,
  type DynamicSection,
  type DynamicSectionBg
} from '../context/ContentContext';

interface DynamicSectionsProps {
  pageKey: DynamicPageKey;
  onNavigate: (page: string, context?: string) => void;
}

const BG_CLASSES: Record<DynamicSectionBg, string> = {
  white: 'bg-white text-[#101010]',
  light: 'bg-[#F8F9FA] text-[#101010] border-y border-[#E9E9E9]',
  dark: 'bg-[#101010] text-white',
  blue: 'bg-[#0F294A] text-white',
  orange: 'bg-[#FF8200] text-white'
};

const PADDING_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'py-10 lg:py-14',
  md: 'py-16 lg:py-22',
  lg: 'py-20 lg:py-28'
};

export function DynamicSections({ pageKey, onNavigate }: DynamicSectionsProps) {
  const { lang } = useLanguage();
  const { customSections } = useSiteContent();

  const sections = (customSections?.[pageKey] || []).filter((s) => s.visible);
  if (sections.length === 0) return null;

  const handleLink = (link?: string) => {
    if (!link) return;
    if (link.startsWith('http')) {
      window.open(link, '_blank', 'noopener,noreferrer');
      return;
    }
    const clean = link.replace(/^#/, '');
    onNavigate(clean || 'contact');
  };

  return (
    <>
      {sections.map((sec) => (
        <RenderDynamicSection key={sec.id} section={sec} lang={lang} onAction={handleLink} />
      ))}
    </>
  );
}

function RenderDynamicSection({
  section,
  lang,
  onAction
}: {
  section: DynamicSection;
  lang: 'pt' | 'en';
  onAction: (link?: string) => void;
}) {
  const bgClass = BG_CLASSES[section.style?.background || 'white'];
  const padClass = PADDING_CLASSES[section.style?.padding || 'md'];
  const isDark = section.style?.background === 'dark' || section.style?.background === 'blue' || section.style?.background === 'orange';
  const isCenter = section.style?.align === 'center';

  const title = lang === 'pt' ? section.title.pt : section.title.en;
  const subtitle = lang === 'pt' ? section.subtitle.pt : section.subtitle.en;
  const body = lang === 'pt' ? section.body.pt : section.body.en;
  const btnText = lang === 'pt' ? section.buttonText.pt : section.buttonText.en;

  if (section.type === 'split_media') {
    const imgLeft = section.style?.imagePosition === 'left';
    return (
      <section className={`relative w-full ${padClass} ${bgClass}`}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className={imgLeft ? 'order-1' : 'order-1 lg:order-2'}>
              {section.image && (
                <div className="rounded-[10px] overflow-hidden border border-black/10 aspect-[16/10] bg-[#101010]">
                  <img src={section.image} alt={title} className="w-full h-full object-cover" />
                </div>
              )}
            </div>
            <div className={`${imgLeft ? 'order-2' : 'order-2 lg:order-1'} space-y-4`}>
              {title && <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">{title}</h2>}
              {subtitle && (
                <p className={`text-base sm:text-lg font-medium ${isDark ? 'text-white/85' : 'text-[#252525]/80'}`}>
                  {subtitle}
                </p>
              )}
              {body && (
                <p className={`text-sm sm:text-base leading-relaxed whitespace-pre-line ${isDark ? 'text-white/75' : 'text-[#252525]/75'}`}>
                  {body}
                </p>
              )}
              {btnText && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onAction(section.buttonLink)}
                    className={`px-6 py-3 rounded-[10px] text-sm font-semibold transition-colors cursor-pointer ${
                      section.style?.background === 'orange'
                        ? 'bg-[#101010] hover:bg-[#252525] text-white'
                        : 'bg-[#FF8200] hover:bg-[#FFAA42] text-white'
                    }`}
                  >
                    {btnText}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (section.type === 'cta_banner') {
    return (
      <section className={`relative w-full overflow-hidden ${padClass} ${bgClass}`}>
        {section.image && (
          <div className="absolute inset-0 pointer-events-none">
            <img src={section.image} alt={title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/70" />
          </div>
        )}
        <div className={`container relative z-10 ${isCenter ? 'text-center' : 'text-left'}`}>
          <div className={`max-w-3xl ${isCenter ? 'mx-auto' : ''} space-y-4`}>
            {title && (
              <h2 className={`text-2xl sm:text-4xl font-bold leading-tight ${section.image ? 'text-white' : ''}`}>
                {title}
              </h2>
            )}
            {subtitle && (
              <p className={`text-base sm:text-lg ${section.image || isDark ? 'text-white/85' : 'text-[#252525]/80'}`}>
                {subtitle}
              </p>
            )}
            {btnText && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onAction(section.buttonLink)}
                  className="px-7 py-3.5 rounded-[10px] bg-[#FF8200] hover:bg-[#FFAA42] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {btnText}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (section.type === 'cards_grid') {
    return (
      <section className={`relative w-full ${padClass} ${bgClass}`}>
        <div className="container space-y-10">
          {(title || subtitle) && (
            <div className={isCenter ? 'text-center max-w-2xl mx-auto space-y-2' : 'max-w-2xl space-y-2'}>
              {title && <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">{title}</h2>}
              {subtitle && (
                <p className={`text-sm sm:text-base ${isDark ? 'text-white/80' : 'text-[#252525]/70'}`}>{subtitle}</p>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(section.items || []).map((item) => {
              const cardTitle = lang === 'pt' ? item.title.pt : item.title.en;
              const cardDesc = lang === 'pt' ? item.description.pt : item.description.en;
              return (
                <div
                  key={item.id}
                  onClick={() => item.link && onAction(item.link)}
                  className={`bg-white text-[#101010] rounded-[10px] border border-[#E9E9E9] p-[10px] flex flex-col justify-between ${
                    item.link ? 'cursor-pointer hover:border-[#FF8200] transition-colors' : ''
                  }`}
                >
                  <div>
                    {item.image && (
                      <div className="aspect-[16/9] w-full rounded-[8px] overflow-hidden bg-[#101010] mb-3">
                        <img src={item.image} alt={cardTitle} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="px-2 pb-2 space-y-1.5">
                      {cardTitle && <h3 className="text-lg font-bold text-[#101010]">{cardTitle}</h3>}
                      {cardDesc && <p className="text-sm text-[#252525]/75 leading-relaxed">{cardDesc}</p>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  if (section.type === 'gallery') {
    return (
      <section className={`relative w-full ${padClass} ${bgClass}`}>
        <div className="container space-y-8">
          {(title || subtitle) && (
            <div className={isCenter ? 'text-center max-w-2xl mx-auto space-y-2' : 'max-w-2xl space-y-2'}>
              {title && <h2 className="text-2xl sm:text-3xl font-bold">{title}</h2>}
              {subtitle && <p className={`text-sm ${isDark ? 'text-white/80' : 'text-[#252525]/70'}`}>{subtitle}</p>}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {(section.items || []).map((item) => (
              <div key={item.id} className="rounded-[10px] overflow-hidden border border-[#E9E9E9] bg-white p-[10px]">
                <div className="aspect-[16/10] rounded-[8px] overflow-hidden bg-[#101010]">
                  <img
                    src={item.image}
                    alt={lang === 'pt' ? item.title.pt : item.title.en}
                    className="w-full h-full object-cover"
                  />
                </div>
                {(lang === 'pt' ? item.title.pt : item.title.en) && (
                  <p className="text-xs font-medium text-[#252525] mt-2 px-1">
                    {lang === 'pt' ? item.title.pt : item.title.en}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // rich_text
  return (
    <section className={`relative w-full ${padClass} ${bgClass}`}>
      <div className="container">
        <div className={`max-w-4xl ${isCenter ? 'mx-auto text-center' : ''} space-y-4`}>
          {title && <h2 className="text-2xl sm:text-3xl font-bold">{title}</h2>}
          {subtitle && (
            <p className={`text-base font-medium ${isDark ? 'text-white/85' : 'text-[#252525]/80'}`}>{subtitle}</p>
          )}
          {body && (
            <div className={`text-sm sm:text-base leading-relaxed whitespace-pre-line ${isDark ? 'text-white/75' : 'text-[#252525]/75'}`}>
              {body}
            </div>
          )}
          {btnText && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onAction(section.buttonLink)}
                className="px-6 py-3 rounded-[10px] bg-[#FF8200] hover:bg-[#FFAA42] text-white text-sm font-semibold cursor-pointer"
              >
                {btnText}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
