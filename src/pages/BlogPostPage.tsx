import { useLanguage } from '../i18n/LanguageContext';
import { useSiteContent } from '../context/ContentContext';

interface BlogPostPageProps {
  slug: string;
  onNavigate: (page: string) => void;
}

export function BlogPostPage({ slug, onNavigate }: BlogPostPageProps) {
  const { lang, t } = useLanguage();
  const { blogPosts } = useSiteContent();

  const post = blogPosts.find((p) => p.slug === slug || p.id === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-white pt-32 pb-20">
        <div className="container text-center max-w-xl">
          <h1 className="text-2xl font-bold text-[#101010] mb-3">
            {lang === 'pt' ? 'Artigo não encontrado' : 'Article not found'}
          </h1>
          <button
            onClick={() => onNavigate('blog')}
            className="px-6 py-2.5 rounded-[10px] bg-[#FF8200] text-white text-sm font-semibold cursor-pointer"
          >
            {lang === 'pt' ? 'Voltar ao Blog' : 'Back to Blog'}
          </button>
        </div>
      </div>
    );
  }

  const title = lang === 'pt' ? post.title.pt : post.title.en;
  const body = lang === 'pt' ? post.content.pt : post.content.en;

  return (
    <div className="bg-white min-h-screen">
      <header className="relative flex flex-col pt-[var(--menubar-height)] bg-[#101010] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            alt={title}
            className="object-cover w-full h-full"
            src={post.coverImage || '/lecasu/hero-energy-v2.jpg'}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/75"></div>
        </div>
        <div className="relative z-10 py-14 lg:py-24">
          <div className="container max-w-4xl text-center">
            <div className="flex items-center justify-center gap-2 text-xs text-white/75 mb-3">
              <button onClick={() => onNavigate('home')} className="hover:text-[#FF8200] cursor-pointer">
                {t('Home')}
              </button>
              <span>/</span>
              <button onClick={() => onNavigate('blog')} className="hover:text-[#FF8200] cursor-pointer">
                Blog
              </button>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">{title}</h1>
            <p className="text-xs sm:text-sm text-white/80">
              {lang === 'pt' ? post.category.pt : post.category.en} • {post.date} • {post.author}
            </p>
          </div>
        </div>
      </header>

      <main className="py-14 lg:py-20">
        <div className="container max-w-3xl">
          <div className="mb-8 rounded-[10px] overflow-hidden border border-[#E9E9E9]">
            <img
              src={post.coverImage || '/lecasu/hero-energy-v2.jpg'}
              alt={title}
              className="w-full max-h-[460px] object-cover"
            />
          </div>

          {post.blocks && post.blocks.length > 0 ? (
            <div className="space-y-8">
              {post.blocks.map((block) =>
                block.type === 'text' ? (
                  <div key={block.id} className="space-y-3">
                    {(lang === 'pt' ? block.heading?.pt : block.heading?.en) && (
                      <h2 className="text-2xl font-bold text-[#101010]">
                        {lang === 'pt' ? block.heading?.pt : block.heading?.en}
                      </h2>
                    )}
                    <div className="text-[#252525] text-base sm:text-lg leading-relaxed whitespace-pre-line">
                      {lang === 'pt' ? block.body?.pt : block.body?.en}
                    </div>
                  </div>
                ) : (
                  <figure key={block.id} className="space-y-2">
                    {block.imageUrl && (
                      <div className="rounded-[10px] overflow-hidden border border-[#E9E9E9]">
                        <img
                          src={block.imageUrl}
                          alt={(lang === 'pt' ? block.caption?.pt : block.caption?.en) || title}
                          className="w-full max-h-[480px] object-cover"
                        />
                      </div>
                    )}
                    {(lang === 'pt' ? block.caption?.pt : block.caption?.en) && (
                      <figcaption className="text-xs text-[#252525]/60 text-center">
                        {lang === 'pt' ? block.caption?.pt : block.caption?.en}
                      </figcaption>
                    )}
                  </figure>
                )
              )}
            </div>
          ) : (
            <div className="prose max-w-none text-[#252525] text-base sm:text-lg leading-relaxed whitespace-pre-line">
              {body}
            </div>
          )}

          <div className="mt-12 pt-8 border-t border-[#E9E9E9] flex items-center justify-between">
            <button
              onClick={() => onNavigate('blog')}
              className="px-5 py-2.5 rounded-[10px] border border-[#E9E9E9] hover:border-[#101010] text-sm font-semibold text-[#101010] cursor-pointer"
            >
              ← {lang === 'pt' ? 'Todos os Artigos' : 'All Articles'}
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 rounded-[10px] bg-[#FF8200] hover:bg-[#FFAA42] text-sm font-semibold text-white cursor-pointer"
            >
              {lang === 'pt' ? 'Falar com a Equipa' : 'Contact Team'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
