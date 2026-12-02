import { useLanguage } from '../i18n/LanguageContext';
import { useSiteContent } from '../context/ContentContext';

interface BlogPageProps {
  onNavigate: (page: string) => void;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  const { lang, t } = useLanguage();
  const { banners, blogPosts } = useSiteContent();

  const publishedPosts = blogPosts.filter((post) => post.published);

  return (
    <div className="bg-white min-h-screen">
      {/* Subpage Header Banner */}
      <header className="relative flex flex-col pt-[var(--menubar-height)] bg-[#101010] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            alt="Blog Header Background"
            width={1920}
            height={936}
            className="object-cover object-top w-full h-full"
            src={banners.blog || '/lecasu/hero-energy-v2.jpg'}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/70"></div>
        </div>
        <div className="relative z-10 py-12 lg:py-20 xl:py-26">
          <div className="container">
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <nav aria-label="breadcrumb">
                <ol className="flex flex-wrap items-center gap-2.5 text-sm text-white/70">
                  <li className="inline-flex items-center gap-1">
                    <button
                      onClick={() => onNavigate('home')}
                      className="transition-colors text-base text-white/70 hover:text-[#FF8200] cursor-pointer"
                    >
                      {t('Home')}
                    </button>
                  </li>
                  <li className="text-white/40 text-sm">/</li>
                  <li className="inline-flex items-center gap-1">
                    <span className="font-semibold text-sm text-[#FF8200]">Blog</span>
                  </li>
                </ol>
              </nav>
              <h1 className="text-3xl font-bold text-center text-white md:text-5xl lg:text-6xl leading-[1.1]">
                {lang === 'pt' ? 'Blog & Artigos Técnicos' : 'Blog & Technical Articles'}
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-16 lg:py-24 bg-[#F8F9FA]">
        <div className="container">
          {publishedPosts.length === 0 ? (
            <div className="bg-white rounded-[10px] border border-[#E9E9E9] p-10 text-center max-w-2xl mx-auto">
              <h2 className="text-xl font-bold text-[#101010] mb-2">
                {lang === 'pt' ? 'Em breve novos artigos' : 'New articles coming soon'}
              </h2>
              <p className="text-sm text-[#252525]/70 mb-6">
                {lang === 'pt'
                  ? 'A nossa equipa técnica está a preparar conteúdos e notas de engenharia.'
                  : 'Our engineering team is preparing technical notes and updates.'}
              </p>
              <button
                onClick={() => onNavigate('home')}
                className="px-6 py-2.5 rounded-[10px] bg-[#FF8200] hover:bg-[#FFAA42] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {lang === 'pt' ? 'Voltar ao Início' : 'Back to Home'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedPosts.map((post) => (
                <article
                  key={post.id}
                  onClick={() => onNavigate(`blog/${post.slug}`)}
                  className="bg-white rounded-[10px] border border-[#E9E9E9] p-[10px] flex flex-col justify-between hover:border-[#FF8200] transition-colors cursor-pointer group"
                >
                  <div>
                    <div className="aspect-[16/9] w-full rounded-[8px] overflow-hidden bg-[#101010] mb-4">
                      <img
                        src={post.coverImage || '/lecasu/hero-energy-v2.jpg'}
                        alt={lang === 'pt' ? post.title.pt : post.title.en}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="px-2">
                      <div className="text-xs font-semibold text-[#FF8200] mb-1">
                        {lang === 'pt' ? post.category.pt : post.category.en} • {post.date}
                      </div>
                      <h2 className="text-lg font-bold text-[#101010] mb-2 line-clamp-2">
                        {lang === 'pt' ? post.title.pt : post.title.en}
                      </h2>
                      <p className="text-sm text-[#252525]/75 line-clamp-3 leading-relaxed">
                        {lang === 'pt' ? post.excerpt.pt : post.excerpt.en}
                      </p>
                    </div>
                  </div>
                  <div className="px-2 pt-4 mt-4 border-t border-[#E9E9E9] flex items-center justify-between">
                    <span className="text-xs text-[#252525]/60">{post.author}</span>
                    <span className="text-xs font-semibold text-[#101010] group-hover:text-[#FF8200]">
                      {lang === 'pt' ? 'Ler artigo →' : 'Read article →'}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
