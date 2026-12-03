import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  FileText,
  Files,
  FolderKanban,
  Image as ImageIcon,
  Settings,
  Search,
  Eye,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  ChevronDown,
  Bold,
  Italic,
  List,
  Link2,
  Upload,
  LogOut,
  ExternalLink,
  Check,
  X,
  Monitor,
  Tablet,
  Smartphone,
  Wrench
} from 'lucide-react';
import type { ProjectDetail } from '../data/projectsData';
import { servicesData as fallbackServicesData, type ServiceItem } from '../data/servicesData';
import {
  defaultBanners,
  defaultContacts,
  defaultCustomSections,
  defaultFooter,
  defaultHero,
  defaultPages,
  defaultSectionImages,
  type BlogBlock,
  type BlogPost,
  type CustomSectionsMap,
  type DynamicPageKey,
  type FooterContent,
  type SiteBanners,
  type SiteContacts,
  type SiteHero,
  type SitePages,
  type SectionImages
} from '../context/ContentContext';
import { MediaLibraryModal, type MediaItem } from '../components/MediaLibraryModal';
import { SectionBuilderPanel } from '../components/SectionBuilderPanel';
import { compressImageFile } from '../utils/imageUpload';

interface SiteContent {
  hero: SiteHero;
  contacts: SiteContacts;
  banners: SiteBanners;
  sectionImages: SectionImages;
  pages: SitePages;
  customSections: CustomSectionsMap;
  footer: FooterContent;
  services: Record<string, ServiceItem>;
  blogPosts: BlogPost[];
  projects: ProjectDetail[];
}

interface AdminPageProps {
  onNavigate: (page: string) => void;
}

type NavSection = 'dashboard' | 'pages' | 'services' | 'posts' | 'projects' | 'media' | 'settings';
type EditorLang = 'pt' | 'en';
type PostSubTab = 'content' | 'meta' | 'seo';
type PageSubTab = 'content' | 'banners' | 'sections';

const PREVIEW_HASH_MAP: Record<string, string> = {
  home: '#home',
  about: '#about',
  energy: '#energy',
  engineering: '#engineering',
  services: '#service',
  contact: '#contact',
  projects: '#project',
  blog: '#blog'
};

export function AdminPage({ onNavigate }: AdminPageProps) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('lecasu_admin_token'));
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [content, setContent] = useState<SiteContent | null>(null);
  const [activeNav, setActiveNav] = useState<NavSection>('dashboard');
  const [editorLang, setEditorLang] = useState<EditorLang>('pt');
  const [globalSearch, setGlobalSearch] = useState('');

  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const hasLoadedOnceRef = useRef(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Page editor state
  const [activePageKey, setActivePageKey] = useState<DynamicPageKey>('home');
  const [pageSubTab, setPageSubTab] = useState<PageSubTab>('content');
  const [editingServiceId, setEditingServiceId] = useState<string>('energia-solar');

  // Post editor state
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [postSubTab, setPostSubTab] = useState<PostSubTab>('content');
  const [newTagInput, setNewTagInput] = useState('');

  // Project editor state
  const [editingProject, setEditingProject] = useState<ProjectDetail | null>(null);
  const [isCreatingProject, setIsCreatingProject] = useState(false);

  // Preview Modal state
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewHash, setPreviewHash] = useState('#home');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  // Media Library Modal & embedded Media view
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [mediaCallback, setMediaCallback] = useState<((url: string) => void) | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [mediaLoading, setMediaLoading] = useState(false);
  const [mediaFilter, setMediaFilter] = useState<'all' | 'uploads' | 'lecasu'>('all');

  const normalizeContent = (data: any): SiteContent => ({
    hero: { ...defaultHero, ...(data?.hero || {}) },
    contacts: { ...defaultContacts, ...(data?.contacts || {}) },
    banners: { ...defaultBanners, ...(data?.banners || {}) },
    sectionImages: { ...defaultSectionImages, ...(data?.sectionImages || {}) },
    pages: {
      home: { ...defaultPages.home, ...(data?.pages?.home || {}) },
      about: { ...defaultPages.about, ...(data?.pages?.about || {}) },
      energy: { ...defaultPages.energy, ...(data?.pages?.energy || {}) },
      engineering: { ...defaultPages.engineering, ...(data?.pages?.engineering || {}) },
      services: { ...defaultPages.services, ...(data?.pages?.services || {}) },
      contact: { ...defaultPages.contact, ...(data?.pages?.contact || {}) }
    },
    customSections: { ...defaultCustomSections, ...(data?.customSections || {}) },
    footer: { ...defaultFooter, ...(data?.footer || {}) },
    services: { ...fallbackServicesData, ...(data?.services || {}) },
    blogPosts: Array.isArray(data?.blogPosts) ? data.blogPosts : [],
    projects: Array.isArray(data?.projects) ? data.projects : []
  });

  const loadContent = async () => {
    try {
      const res = await fetch(`/api/cms.php?action=get_content&t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const text = await res.text();
        if (!text.trim().startsWith('<?php')) {
          const data = JSON.parse(text);
          const normalized = normalizeContent(data);
          setContent(normalized);
          try {
            localStorage.setItem('lecasu_dynamic_content', JSON.stringify(normalized));
          } catch {
            // ignore quota
          }
          return;
        }
      }
    } catch {
      // fallback
    }

    try {
      const local = localStorage.getItem('lecasu_dynamic_content');
      if (local) {
        const parsed = JSON.parse(local);
        if (parsed && parsed.hero) {
          setContent(normalizeContent(parsed));
          return;
        }
      }
    } catch {
      // ignore
    }

    try {
      const staticRes = await fetch(`/data/site_content.json?t=${Date.now()}`, { cache: 'no-store' });
      if (staticRes.ok) {
        const staticData = await staticRes.json();
        setContent(normalizeContent(staticData));
      }
    } catch (err) {
      console.error('Erro ao carregar dados do CMS:', err);
    }
  };

  const loadMediaList = async () => {
    setMediaLoading(true);
    try {
      const res = await fetch(`/api/cms.php?action=list_media&t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.items)) {
          setMediaItems(data.items);
        }
      }
    } catch {
      // ignore
    } finally {
      setMediaLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadContent();
      loadMediaList();
    }
  }, [token]);

  useEffect(() => {
    if (!content) return;
    if (!hasLoadedOnceRef.current) {
      hasLoadedOnceRef.current = true;
    } else {
      setHasUnsavedChanges(true);
    }
    try {
      localStorage.setItem('lecasu_dynamic_content', JSON.stringify(content));
      window.dispatchEvent(new Event('lecasu_content_updated'));
    } catch {
      // ignore quota
    }
  }, [content]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError(null);

    try {
      const res = await fetch('/api/cms.php?action=login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const text = await res.text();
      if (text.trim().startsWith('<?php')) throw new Error('PHP unavailable');
      const data = JSON.parse(text);
      if (res.ok && data.success && data.token) {
        localStorage.setItem('lecasu_admin_token', data.token);
        setToken(data.token);
      } else {
        setLoginError(data.message || 'Credenciais inválidas');
      }
    } catch {
      if (username === 'admin' || username === 'admin@lecasu.co.mz') {
        const devToken = 'dev_local_token_' + Date.now();
        localStorage.setItem('lecasu_admin_token', devToken);
        setToken(devToken);
      } else {
        setLoginError('Não foi possível conectar ao servidor. Verifique as credenciais.');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('lecasu_admin_token');
    setToken(null);
  };

  const saveContentToServer = async (nextContent: SiteContent) => {
    setIsSaving(true);
    setSaveMessage(null);

    try {
      try {
        localStorage.setItem('lecasu_dynamic_content', JSON.stringify(nextContent));
        window.dispatchEvent(new Event('lecasu_content_updated'));
      } catch {
        // ignore quota
      }

      const res = await fetch('/api/cms.php?action=save_content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(nextContent)
      });

      const text = await res.text();
      if (!text.trim().startsWith('<?php')) {
        const data = JSON.parse(text);
        if (res.ok && data.success) {
          setHasUnsavedChanges(false);
          setSaveMessage({ type: 'success', text: 'Alterações guardadas com sucesso!' });
          return;
        }
        setSaveMessage({ type: 'error', text: data.message || 'Erro ao guardar no servidor.' });
        return;
      }
      setSaveMessage({ type: 'error', text: 'Servidor PHP indisponível neste ambiente.' });
    } catch {
      setSaveMessage({ type: 'error', text: 'Falha de ligação ao guardar no servidor.' });
    } finally {
      setIsSaving(false);
      setTimeout(() => setSaveMessage(null), 4000);
    }
  };

  const handleSave = async () => {
    if (!content) return;
    let updated = content;

    if (activeNav === 'posts' && editingPost) {
      const updatedPosts = isCreatingPost
        ? [editingPost, ...content.blogPosts]
        : content.blogPosts.map((p) => (p.id === editingPost.id ? editingPost : p));
      updated = { ...content, blogPosts: updatedPosts };
      setContent(updated);
      setIsCreatingPost(false);
    } else if (activeNav === 'projects' && editingProject) {
      const updatedProjects = isCreatingProject
        ? [editingProject, ...content.projects]
        : content.projects.map((p) => (p.id === editingProject.id ? editingProject : p));
      updated = { ...content, projects: updatedProjects };
      setContent(updated);
      setIsCreatingProject(false);
    }

    await saveContentToServer(updated);
  };

  const handleImageUpload = async (file: File, onDone: (url: string) => void) => {
    setUploadingImage(true);
    try {
      const compressed = await compressImageFile(file, 1920, 0.85);
      const formData = new FormData();
      formData.append('image', compressed);

      const res = await fetch('/api/cms.php?action=upload_image', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });

      const text = await res.text();
      if (!text.trim().startsWith('<?php')) {
        const data = JSON.parse(text);
        if (res.ok && data.success && data.url) {
          onDone(data.url);
          loadMediaList();
          return;
        }
        alert(data.message || 'Erro no upload da imagem');
        return;
      }
      alert('Servidor de upload não disponível.');
    } catch {
      alert('Erro ao carregar imagem. Tente novamente.');
    } finally {
      setUploadingImage(false);
    }
  };

  const openMediaLibrary = (cb: (url: string) => void) => {
    setMediaCallback(() => cb);
    setMediaModalOpen(true);
  };

  const handleDeleteMedia = async (url: string) => {
    if (!confirm('Remover esta imagem carregada?')) return;
    try {
      const res = await fetch('/api/cms.php?action=delete_media', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ url })
      });
      if (res.ok) {
        setMediaItems((prev) => prev.filter((item) => item.url !== url));
      }
    } catch {
      // ignore
    }
  };

  // Drag & Drop / Dashed Upload Box matching reference layout
  const renderUploadDropzone = (label: string, value: string, onChange: (url: string) => void) => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-[#252525]/80">{label}</label>
        <button
          type="button"
          onClick={() => openMediaLibrary(onChange)}
          className="text-xs font-semibold text-[#FF8200] hover:underline cursor-pointer"
        >
          Escolher da Biblioteca
        </button>
      </div>
      {value && (
        <div className="relative aspect-[16/7] w-full rounded-[8px] overflow-hidden border border-[#E9E9E9] bg-[#101010]">
          <img src={value} alt={label} className="w-full h-full object-cover" />
        </div>
      )}
      <label className="flex items-center justify-center gap-2 w-full py-5 px-4 rounded-[8px] border border-dashed border-[#252525]/25 hover:border-[#FF8200] bg-[#F8F9FA] cursor-pointer transition-colors text-xs text-[#252525]/70">
        <ImageIcon className="size-4 text-[#252525]/50" />
        <span>
          {uploadingImage ? (
            'A carregar imagem...'
          ) : (
            <>
              <span className="font-semibold text-[#FF8200]">Carregar ficheiro</span> ou arrastar e largar
            </>
          )}
        </span>
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleImageUpload(file, onChange);
          }}
        />
      </label>
    </div>
  );

  // Login screen
  if (!token) {
    return (
      <div className="min-h-screen bg-[#101010] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#151515] border border-white/10 rounded-[10px] p-8 shadow-2xl text-white">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="size-9 rounded-[8px] bg-[#FF8200] flex items-center justify-center font-black text-white text-lg">
              L
            </div>
            <div>
              <span className="font-bold text-lg tracking-wide block leading-tight">LECASU CMS</span>
              <span className="text-[11px] uppercase tracking-widest text-white/50">Painel Editorial</span>
            </div>
          </div>

          {loginError && (
            <div className="mb-6 p-3 rounded-[8px] bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-white/70 mb-2">
                Utilizador / E-mail
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin@lecasu.co.mz"
                required
                className="w-full px-4 py-2.5 rounded-[8px] bg-[#101010] border border-white/15 text-white placeholder-white/30 focus:outline-[#FF8200]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-white/70 mb-2">
                Palavra-passe
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-2.5 rounded-[8px] bg-[#101010] border border-white/15 text-white placeholder-white/30 focus:outline-[#FF8200]"
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3 rounded-[10px] bg-[#FF8200] hover:bg-[#FFAA42] text-white font-semibold transition-colors cursor-pointer disabled:opacity-50"
            >
              {isLoggingIn ? 'A autenticar...' : 'Entrar no Painel'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => onNavigate('home')}
              className="text-xs text-white/50 hover:text-white transition-colors cursor-pointer"
            >
              ← Voltar ao Website Oficial
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-[#101010] flex items-center justify-center text-white">
        <div className="text-center space-y-3">
          <div className="size-8 border-2 border-[#FF8200] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-sm text-white/70">A carregar LECASU CMS...</p>
        </div>
      </div>
    );
  }

  const createEmptyPost = (): BlogPost => ({
    id: 'post-' + Date.now(),
    slug: 'novo-artigo-' + Date.now(),
    title: { pt: 'Novo Artigo Técnico', en: 'New Technical Article' },
    excerpt: { pt: 'Resumo breve do artigo...', en: 'Short article summary...' },
    content: { pt: '', en: '' },
    blocks: [
      {
        id: 'blk-' + Date.now(),
        type: 'text',
        heading: { pt: 'Introdução', en: 'Introduction' },
        body: {
          pt: 'Escreva aqui o conteúdo principal do seu artigo.',
          en: 'Write the main content of your article here.'
        }
      },
      {
        id: 'blk-' + (Date.now() + 1),
        type: 'image',
        imageUrl: '/lecasu/hero-energy-v2.jpg',
        caption: { pt: '', en: '' }
      }
    ],
    category: { pt: 'Energia Solar', en: 'Solar Energy' },
    tags: ['Energia Solar'],
    coverImage: '/lecasu/hero-energy-v2.jpg',
    author: 'Equipa Técnica LECASU',
    date: new Date().toISOString().slice(0, 10),
    time: '09:00',
    published: true,
    publishedPt: true,
    publishedEn: true,
    seo: {
      metaTitle: { pt: '', en: '' },
      metaDescription: { pt: '', en: '' }
    }
  });

  const moveBlock = (index: number, direction: -1 | 1) => {
    if (!editingPost?.blocks) return;
    const next = [...editingPost.blocks];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setEditingPost({ ...editingPost, blocks: next });
  };

  const addBlock = (type: 'text' | 'image') => {
    if (!editingPost) return;
    const blocks: BlogBlock[] = editingPost.blocks ? [...editingPost.blocks] : [];
    if (type === 'text') {
      blocks.push({
        id: 'blk-' + Date.now(),
        type: 'text',
        heading: { pt: 'Novo Subtítulo', en: 'New Subheading' },
        body: { pt: '', en: '' }
      });
    } else {
      blocks.push({
        id: 'blk-' + Date.now(),
        type: 'image',
        imageUrl: '/lecasu/hero-energy-v2.jpg',
        caption: { pt: '', en: '' }
      });
    }
    setEditingPost({ ...editingPost, blocks });
  };

  const navItems: { id: NavSection; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="size-4" /> },
    { id: 'pages', label: 'Páginas & Construtor', icon: <Files className="size-4" /> },
    { id: 'services', label: 'Serviços', icon: <Wrench className="size-4" /> },
    { id: 'posts', label: 'Artigos (Blog)', icon: <FileText className="size-4" /> },
    { id: 'projects', label: 'Projetos', icon: <FolderKanban className="size-4" /> },
    { id: 'media', label: 'Media', icon: <ImageIcon className="size-4" /> }
  ];

  const filteredPosts = content.blogPosts.filter((p) =>
    !globalSearch.trim() ||
    p.title.pt.toLowerCase().includes(globalSearch.toLowerCase()) ||
    p.title.en.toLowerCase().includes(globalSearch.toLowerCase())
  );

  const filteredProjects = content.projects.filter((p) =>
    !globalSearch.trim() ||
    p.title.toLowerCase().includes(globalSearch.toLowerCase()) ||
    p.client.toLowerCase().includes(globalSearch.toLowerCase())
  );

  const filteredMedia = mediaItems.filter((item) => {
    if (mediaFilter !== 'all' && item.folder !== mediaFilter) return false;
    if (globalSearch.trim() && !item.name.toLowerCase().includes(globalSearch.toLowerCase())) return false;
    return true;
  });

  const renderToggle = (checked: boolean, onToggle: () => void, label: string) => (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-xs font-medium text-[#252525]">{label}</span>
      <button
        type="button"
        onClick={onToggle}
        className={`relative w-10 h-5 rounded-full transition-colors cursor-pointer ${
          checked ? 'bg-[#FF8200]' : 'bg-[#E9E9E9]'
        }`}
      >
        <span
          className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-transform ${
            checked ? 'left-5.5' : 'left-0.5'
          }`}
        />
      </button>
    </div>
  );

  const renderActionHeader = (
    titleValue: string,
    onTitleChange: ((v: string) => void) | null,
    previewTargetHash: string
  ) => (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
      {onTitleChange ? (
        <input
          type="text"
          value={titleValue}
          onChange={(e) => onTitleChange(e.target.value)}
          className="flex-1 min-w-[240px] px-4 py-2.5 rounded-[10px] bg-white border border-[#E9E9E9] text-base font-bold text-[#101010] focus:outline-[#FF8200]"
        />
      ) : (
        <h1 className="text-xl font-bold text-[#101010]">{titleValue}</h1>
      )}

      <div className="flex items-center gap-2.5">
        {saveMessage ? (
          <span
            className={`text-xs font-semibold px-3 py-2 rounded-[8px] ${
              saveMessage.type === 'success'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}
          >
            {saveMessage.text}
          </span>
        ) : hasUnsavedChanges ? (
          <span className="text-xs font-semibold px-3 py-1.5 rounded-[8px] bg-amber-50 text-amber-800 border border-amber-200">
            Alterações por guardar
          </span>
        ) : null}

        {/* Language selector */}
        <div className="relative">
          <select
            value={editorLang}
            onChange={(e) => setEditorLang(e.target.value as EditorLang)}
            className="appearance-none bg-white border border-[#E9E9E9] rounded-[10px] pl-3.5 pr-8 py-2 text-xs font-semibold text-[#101010] cursor-pointer focus:outline-[#FF8200]"
          >
            <option value="pt">Português</option>
            <option value="en">English</option>
          </select>
          <ChevronDown className="size-3.5 text-[#252525]/60 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <button
          type="button"
          onClick={() => {
            setPreviewHash(previewTargetHash);
            setPreviewOpen(true);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-white border border-[#E9E9E9] hover:border-[#101010] text-xs font-semibold text-[#101010] cursor-pointer transition-colors"
        >
          <Eye className="size-3.5" />
          <span>Pré-visualizar</span>
        </button>

        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#FF8200] hover:bg-[#FFAA42] text-white text-xs font-semibold cursor-pointer transition-colors disabled:opacity-50 shadow-xs"
        >
          {isSaving ? (
            <>
              <span className="size-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>A guardar...</span>
            </>
          ) : (
            <>
              <Check className="size-3.5" />
              <span>Guardar</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex text-[#101010]">
      {/* Left Dark Vertical Sidebar (#101010) */}
      <aside className="w-60 shrink-0 bg-[#101010] text-white flex flex-col justify-between border-r border-white/10">
        <div>
          {/* Brand Header */}
          <div className="px-5 py-5 flex items-center gap-3 border-b border-white/10">
            <div className="size-8 rounded-[8px] bg-[#FF8200] flex items-center justify-center font-black text-white text-sm shrink-0">
              L
            </div>
            <span className="font-bold text-sm tracking-wide">LECASU CMS</span>
          </div>

          {/* Primary Nav */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    if (item.id !== 'posts') {
                      setEditingPost(null);
                      setIsCreatingPost(false);
                    }
                    if (item.id !== 'projects') {
                      setEditingProject(null);
                      setIsCreatingProject(false);
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#252525] text-white border-l-3 border-[#FF8200]'
                      : 'text-white/65 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className={active ? 'text-[#FF8200]' : 'text-white/50'}>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Settings */}
        <div className="p-3 border-t border-white/10 space-y-1">
          <button
            type="button"
            onClick={() => setActiveNav('settings')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] text-xs font-semibold transition-colors cursor-pointer ${
              activeNav === 'settings'
                ? 'bg-[#252525] text-white border-l-3 border-[#FF8200]'
                : 'text-white/65 hover:text-white hover:bg-white/5'
            }`}
          >
            <Settings className={`size-4 ${activeNav === 'settings' ? 'text-[#FF8200]' : 'text-white/50'}`} />
            <span>Definições</span>
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top White Header Bar */}
        <header className="h-16 bg-white border-b border-[#E9E9E9] px-6 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#252525]/60">
            <span className="font-semibold text-[#101010] capitalize">{activeNav}</span>
            <span>•</span>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1 hover:text-[#FF8200] cursor-pointer"
            >
              <span>Ver Website</span>
              <ExternalLink className="size-3" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="size-3.5 text-[#252525]/45 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Pesquisar..."
                className="pl-8 pr-3 py-1.5 rounded-[8px] bg-[#F8F9FA] border border-[#E9E9E9] text-xs text-[#101010] w-56 focus:outline-[#FF8200]"
              />
            </div>

            <div className="flex items-center gap-2 pl-2 border-l border-[#E9E9E9]">
              <div className="size-8 rounded-full bg-[#101010] text-white flex items-center justify-center text-xs font-bold">
                AD
              </div>
              <button
                type="button"
                onClick={handleLogout}
                title="Terminar Sessão"
                className="p-2 rounded-[8px] text-[#252525]/60 hover:text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
              >
                <LogOut className="size-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Workspace Content */}
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {/* 1. DASHBOARD */}
          {activeNav === 'dashboard' && (
            <div className="w-full space-y-6">
              {renderActionHeader('Painel Geral LECASU', null, '#home')}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Páginas Editáveis', value: '6', action: () => setActiveNav('pages') },
                  { label: 'Artigos no Blog', value: String(content.blogPosts.length), action: () => setActiveNav('posts') },
                  { label: 'Projetos Oficiais', value: String(content.projects.length), action: () => setActiveNav('projects') },
                  { label: 'Imagens na Media', value: String(mediaItems.length), action: () => setActiveNav('media') }
                ].map((stat) => (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={stat.action}
                    className="bg-white rounded-[10px] border border-[#E9E9E9] p-5 text-left hover:border-[#FF8200] transition-colors cursor-pointer"
                  >
                    <span className="text-xs font-semibold text-[#252525]/60 block">{stat.label}</span>
                    <span className="text-3xl font-bold text-[#101010] mt-2 block">{stat.value}</span>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-[10px] border border-[#E9E9E9] p-6 space-y-4">
                  <h2 className="text-base font-bold text-[#101010]">Ações Rápidas</h2>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveNav('posts');
                        setIsCreatingPost(true);
                        setEditingPost(createEmptyPost());
                      }}
                      className="p-3.5 rounded-[10px] bg-[#FF8200] hover:bg-[#FFAA42] text-white text-xs font-semibold text-left cursor-pointer transition-colors"
                    >
                      + Escrever Artigo no Blog
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveNav('pages')}
                      className="p-3.5 rounded-[10px] bg-[#101010] hover:bg-[#252525] text-white text-xs font-semibold text-left cursor-pointer transition-colors"
                    >
                      Editar Páginas & Banners
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveNav('projects')}
                      className="p-3.5 rounded-[10px] bg-[#F8F9FA] border border-[#E9E9E9] hover:border-[#FF8200] text-[#101010] text-xs font-semibold text-left cursor-pointer transition-colors"
                    >
                      Gerir Projetos
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveNav('media')}
                      className="p-3.5 rounded-[10px] bg-[#F8F9FA] border border-[#E9E9E9] hover:border-[#FF8200] text-[#101010] text-xs font-semibold text-left cursor-pointer transition-colors"
                    >
                      Biblioteca de Media
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-[10px] border border-[#E9E9E9] p-6 space-y-3">
                  <h2 className="text-base font-bold text-[#101010]">Resumo Institucional</h2>
                  <div className="text-xs text-[#252525]/75 space-y-2">
                    <p><strong>Sede:</strong> {content.contacts.address}</p>
                    <p><strong>Telefone:</strong> {content.contacts.phone}</p>
                    <p><strong>Email:</strong> {content.contacts.email}</p>
                    <p><strong>Horário:</strong> {content.contacts.workingHours.pt}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. ARTIGOS / BLOG (Matches Reference Layout 1:1) */}
          {activeNav === 'posts' && (
            <div className="w-full">
              {!editingPost ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-xl font-bold text-[#101010]">Artigos & Blog</h1>
                      <p className="text-xs text-[#252525]/60">Crie e edite artigos técnicos com blocos de texto e imagem.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCreatingPost(true);
                        setEditingPost(createEmptyPost());
                        setPostSubTab('content');
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#FF8200] hover:bg-[#FFAA42] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="size-4" />
                      <span>Novo Artigo</span>
                    </button>
                  </div>

                  {filteredPosts.length === 0 ? (
                    <div className="bg-white rounded-[10px] border border-[#E9E9E9] p-12 text-center space-y-3">
                      <p className="text-sm text-[#252525]/70">Ainda não existem artigos no blog.</p>
                      <button
                        type="button"
                        onClick={() => {
                          setIsCreatingPost(true);
                          setEditingPost(createEmptyPost());
                        }}
                        className="px-4 py-2 rounded-[10px] bg-[#FF8200] text-white text-xs font-semibold cursor-pointer"
                      >
                        Criar Primeiro Artigo
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredPosts.map((post) => (
                        <div
                          key={post.id}
                          className="bg-white rounded-[10px] border border-[#E9E9E9] p-[10px] flex flex-col justify-between"
                        >
                          <div>
                            <div className="aspect-[16/9] rounded-[8px] overflow-hidden bg-[#101010] mb-3">
                              <img
                                src={post.coverImage || '/lecasu/hero-energy-v2.jpg'}
                                alt={post.title.pt}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <span className="text-[11px] font-bold text-[#FF8200]">
                              {post.published ? 'Publicado' : 'Rascunho'} • {post.date}
                            </span>
                            <h3 className="font-bold text-sm text-[#101010] mt-1 line-clamp-2">
                              {post.title[editorLang]}
                            </h3>
                          </div>
                          <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#E9E9E9]">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingPost(post);
                                setIsCreatingPost(false);
                                setPostSubTab('content');
                              }}
                              className="text-xs font-semibold text-[#101010] hover:text-[#FF8200] cursor-pointer"
                            >
                              Editar Artigo
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (confirm(`Remover "${post.title.pt}"?`)) {
                                  const next = {
                                    ...content,
                                    blogPosts: content.blogPosts.filter((p) => p.id !== post.id)
                                  };
                                  setContent(next);
                                  saveContentToServer(next);
                                }
                              }}
                              className="text-xs text-red-600 hover:underline cursor-pointer"
                            >
                              Apagar
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <div className="mb-3">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPost(null);
                        setIsCreatingPost(false);
                      }}
                      className="text-xs font-semibold text-[#252525]/60 hover:text-[#101010] cursor-pointer"
                    >
                      ← Voltar à lista de artigos
                    </button>
                  </div>

                  {renderActionHeader(
                    editingPost.title[editorLang],
                    (val) =>
                      setEditingPost({
                        ...editingPost,
                        title: { ...editingPost.title, [editorLang]: val },
                        ...(editorLang === 'pt'
                          ? {
                              slug:
                                val
                                  .toLowerCase()
                                  .replace(/[^a-z0-9]+/g, '-')
                                  .replace(/(^-|-$)/g, '') || editingPost.id
                            }
                          : {})
                      }),
                    `#blog/${editingPost.slug}`
                  )}

                  {/* 2-Column Workspace */}
                  <div className="grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-6 items-start">
                    {/* Main Editor Canvas */}
                    <div className="bg-white rounded-[10px] border border-[#E9E9E9] p-5 space-y-5">
                      {/* Sub-tabs: Conteúdo | Meta | SEO */}
                      <div className="flex items-center gap-6 border-b border-[#E9E9E9]">
                        {(
                          [
                            { id: 'content', label: 'Conteúdo' },
                            { id: 'meta', label: 'Meta' },
                            { id: 'seo', label: 'SEO' }
                          ] as { id: PostSubTab; label: string }[]
                        ).map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setPostSubTab(tab.id)}
                            className={`pb-3 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                              postSubTab === tab.id
                                ? 'border-[#FF8200] text-[#FF8200]'
                                : 'border-transparent text-[#252525]/60 hover:text-[#101010]'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      {postSubTab === 'content' && (
                        <div className="space-y-4">
                          {(editingPost.blocks && editingPost.blocks.length > 0
                            ? editingPost.blocks
                            : [
                                {
                                  id: 'legacy-text',
                                  type: 'text' as const,
                                  heading: editingPost.title,
                                  body: editingPost.content
                                }
                              ]
                          ).map((block, idx) => (
                            <div
                              key={block.id}
                              className="rounded-[10px] border border-[#E9E9E9] bg-white overflow-hidden"
                            >
                              {/* Block Header */}
                              <div className="px-4 py-2.5 bg-[#F8F9FA] border-b border-[#E9E9E9] flex items-center justify-between">
                                <span className="text-xs font-semibold text-[#101010] flex items-center gap-1.5">
                                  <ChevronDown className="size-3.5 text-[#252525]/60" />
                                  {block.type === 'text' ? 'Texto' : 'Imagem'}
                                </span>
                                <div className="flex items-center gap-1.5 text-[#252525]/60">
                                  <button
                                    type="button"
                                    onClick={() => moveBlock(idx, -1)}
                                    className="p-1 hover:text-[#101010] cursor-pointer"
                                    title="Mover para cima"
                                  >
                                    <ArrowUp className="size-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => moveBlock(idx, 1)}
                                    className="p-1 hover:text-[#101010] cursor-pointer"
                                    title="Mover para baixo"
                                  >
                                    <ArrowDown className="size-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const next = (editingPost.blocks || []).filter((b) => b.id !== block.id);
                                      setEditingPost({ ...editingPost, blocks: next });
                                    }}
                                    className="p-1 hover:text-red-600 cursor-pointer"
                                    title="Remover bloco"
                                  >
                                    <Trash2 className="size-3.5" />
                                  </button>
                                </div>
                              </div>

                              {/* Block Body */}
                              {block.type === 'text' ? (
                                <div className="p-4 space-y-3">
                                  <div className="flex items-center gap-1.5 pb-2 border-b border-[#E9E9E9] text-[#252525]/70">
                                    {[Bold, Italic, List, Link2].map((Icon, i) => (
                                      <span
                                        key={i}
                                        className="p-1.5 rounded hover:bg-[#F8F9FA] text-[#252525]/70"
                                      >
                                        <Icon className="size-3.5" />
                                      </span>
                                    ))}
                                    <span className="ml-auto text-[11px] font-semibold text-[#FF8200]">
                                      Idioma: {editorLang.toUpperCase()}
                                    </span>
                                  </div>
                                  <input
                                    type="text"
                                    placeholder="Subtítulo da secção..."
                                    value={block.heading?.[editorLang] || ''}
                                    onChange={(e) => {
                                      const next = (editingPost.blocks || []).map((b) =>
                                        b.id === block.id
                                          ? {
                                              ...b,
                                              heading: {
                                                pt: b.heading?.pt || '',
                                                en: b.heading?.en || '',
                                                [editorLang]: e.target.value
                                              }
                                            }
                                          : b
                                      );
                                      setEditingPost({ ...editingPost, blocks: next });
                                    }}
                                    className="w-full text-base font-bold text-[#101010] focus:outline-none"
                                  />
                                  <textarea
                                    rows={4}
                                    placeholder="Escreva o conteúdo do parágrafo..."
                                    value={block.body?.[editorLang] || ''}
                                    onChange={(e) => {
                                      const next = (editingPost.blocks || []).map((b) =>
                                        b.id === block.id
                                          ? {
                                              ...b,
                                              body: {
                                                pt: b.body?.pt || '',
                                                en: b.body?.en || '',
                                                [editorLang]: e.target.value
                                              }
                                            }
                                          : b
                                      );
                                      setEditingPost({ ...editingPost, blocks: next });
                                    }}
                                    className="w-full text-sm text-[#252525] leading-relaxed focus:outline-none resize-y"
                                  />
                                </div>
                              ) : (
                                <div className="p-4 space-y-3">
                                  {renderUploadDropzone('Carregar imagem*', block.imageUrl || '', (url) => {
                                    const next = (editingPost.blocks || []).map((b) =>
                                      b.id === block.id ? { ...b, imageUrl: url } : b
                                    );
                                    setEditingPost({ ...editingPost, blocks: next });
                                  })}
                                  <div>
                                    <label className="block text-xs font-semibold text-[#252525]/70 mb-1">
                                      Legenda ({editorLang.toUpperCase()})
                                    </label>
                                    <input
                                      type="text"
                                      value={block.caption?.[editorLang] || ''}
                                      onChange={(e) => {
                                        const next = (editingPost.blocks || []).map((b) =>
                                          b.id === block.id
                                            ? {
                                                ...b,
                                                caption: {
                                                  pt: b.caption?.pt || '',
                                                  en: b.caption?.en || '',
                                                  [editorLang]: e.target.value
                                                }
                                              }
                                            : b
                                        );
                                        setEditingPost({ ...editingPost, blocks: next });
                                      }}
                                      placeholder="Legenda opcional da imagem..."
                                      className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                                    />
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}

                          {/* + Add block buttons */}
                          <div className="flex flex-wrap items-center gap-2 pt-2">
                            <button
                              type="button"
                              onClick={() => addBlock('text')}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] border border-[#E9E9E9] hover:border-[#FF8200] text-xs font-semibold text-[#101010] cursor-pointer"
                            >
                              <Plus className="size-3.5 text-[#FF8200]" />
                              <span>Adicionar bloco de Texto</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => addBlock('image')}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] border border-[#E9E9E9] hover:border-[#FF8200] text-xs font-semibold text-[#101010] cursor-pointer"
                            >
                              <Plus className="size-3.5 text-[#FF8200]" />
                              <span>Adicionar bloco de Imagem</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {postSubTab === 'meta' && (
                        <div className="space-y-4">
                          {renderUploadDropzone('Imagem de Capa do Artigo', editingPost.coverImage, (url) =>
                            setEditingPost({ ...editingPost, coverImage: url })
                          )}
                          <div>
                            <label className="block text-xs font-bold mb-1">
                              Resumo / Excerpt ({editorLang.toUpperCase()})
                            </label>
                            <textarea
                              rows={3}
                              value={editingPost.excerpt[editorLang]}
                              onChange={(e) =>
                                setEditingPost({
                                  ...editingPost,
                                  excerpt: { ...editingPost.excerpt, [editorLang]: e.target.value }
                                })
                              }
                              className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                            />
                          </div>
                        </div>
                      )}

                      {postSubTab === 'seo' && (
                        <div className="space-y-4">
                          <div>
                            <label className="block text-xs font-bold mb-1">URL Slug</label>
                            <input
                              type="text"
                              value={editingPost.slug}
                              onChange={(e) => setEditingPost({ ...editingPost, slug: e.target.value })}
                              className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold mb-1">
                              Título SEO ({editorLang.toUpperCase()})
                            </label>
                            <input
                              type="text"
                              value={editingPost.seo?.metaTitle?.[editorLang] || editingPost.title[editorLang]}
                              onChange={(e) =>
                                setEditingPost({
                                  ...editingPost,
                                  seo: {
                                    metaTitle: {
                                      pt: editingPost.seo?.metaTitle?.pt || '',
                                      en: editingPost.seo?.metaTitle?.en || '',
                                      [editorLang]: e.target.value
                                    },
                                    metaDescription: editingPost.seo?.metaDescription || { pt: '', en: '' }
                                  }
                                })
                              }
                              className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold mb-1">
                              Meta Descrição ({editorLang.toUpperCase()})
                            </label>
                            <textarea
                              rows={3}
                              value={editingPost.seo?.metaDescription?.[editorLang] || ''}
                              onChange={(e) =>
                                setEditingPost({
                                  ...editingPost,
                                  seo: {
                                    metaTitle: editingPost.seo?.metaTitle || { pt: '', en: '' },
                                    metaDescription: {
                                      pt: editingPost.seo?.metaDescription?.pt || '',
                                      en: editingPost.seo?.metaDescription?.en || '',
                                      [editorLang]: e.target.value
                                    }
                                  }
                                })
                              }
                              className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right Inspector Sidebar */}
                    <div className="bg-white rounded-[10px] border border-[#E9E9E9] p-5 space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#252525]/70 mb-1.5">Autor</label>
                        <input
                          type="text"
                          value={editingPost.author}
                          onChange={(e) => setEditingPost({ ...editingPost, author: e.target.value })}
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs font-semibold"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#252525]/70 mb-1.5">
                          Data de publicação
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="date"
                            value={editingPost.date}
                            onChange={(e) => setEditingPost({ ...editingPost, date: e.target.value })}
                            className="px-2.5 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                          />
                          <input
                            type="time"
                            value={editingPost.time || '09:00'}
                            onChange={(e) => setEditingPost({ ...editingPost, time: e.target.value })}
                            className="px-2.5 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#252525]/70 mb-1.5">
                          Categoria ({editorLang.toUpperCase()})
                        </label>
                        <input
                          type="text"
                          value={editingPost.category[editorLang]}
                          onChange={(e) =>
                            setEditingPost({
                              ...editingPost,
                              category: { ...editingPost.category, [editorLang]: e.target.value }
                            })
                          }
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#252525]/70 mb-1.5">Tags</label>
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {(editingPost.tags || []).map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[6px] bg-[#F8F9FA] border border-[#E9E9E9] text-[11px] font-medium"
                            >
                              {tag}
                              <button
                                type="button"
                                onClick={() =>
                                  setEditingPost({
                                    ...editingPost,
                                    tags: (editingPost.tags || []).filter((t) => t !== tag)
                                  })
                                }
                                className="text-[#252525]/50 hover:text-red-600 cursor-pointer"
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={newTagInput}
                            onChange={(e) => setNewTagInput(e.target.value)}
                            placeholder="Nova tag..."
                            className="flex-1 px-2.5 py-1.5 rounded-[8px] border border-[#E9E9E9] text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (!newTagInput.trim()) return;
                              setEditingPost({
                                ...editingPost,
                                tags: [...(editingPost.tags || []), newTagInput.trim()]
                              });
                              setNewTagInput('');
                            }}
                            className="px-2.5 py-1.5 rounded-[8px] bg-[#101010] text-white text-xs cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-[#E9E9E9] space-y-1">
                        {renderToggle(editingPost.published, () =>
                          setEditingPost({ ...editingPost, published: !editingPost.published }),
                          'Publicado globalmente'
                        )}
                        {renderToggle(editingPost.publishedPt ?? true, () =>
                          setEditingPost({ ...editingPost, publishedPt: !(editingPost.publishedPt ?? true) }),
                          'Publicado em Português'
                        )}
                        {renderToggle(editingPost.publishedEn ?? true, () =>
                          setEditingPost({ ...editingPost, publishedEn: !(editingPost.publishedEn ?? true) }),
                          'Publicado em Inglês'
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 3. PÁGINAS (Hero, Textos PT/EN, Banners & Secções) */}
          {activeNav === 'pages' && (
            <div className="w-full">
              {renderActionHeader(
                `Editar Página: ${
                  activePageKey === 'home'
                    ? 'Página Inicial'
                    : activePageKey === 'about'
                    ? 'Sobre Nós'
                    : activePageKey === 'energy'
                    ? 'Soluções de Energia'
                    : activePageKey === 'engineering'
                    ? 'Soluções de Engenharia'
                    : activePageKey === 'services'
                    ? 'Serviços'
                    : 'Contactos'
                }`,
                null,
                PREVIEW_HASH_MAP[activePageKey] || '#home'
              )}

              <div className="grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-6 items-start">
                <div className="bg-white rounded-[10px] border border-[#E9E9E9] p-5 space-y-5">
                  <div className="flex flex-wrap items-center gap-6 border-b border-[#E9E9E9]">
                    <button
                      type="button"
                      onClick={() => setPageSubTab('content')}
                      className={`pb-3 text-xs font-semibold border-b-2 cursor-pointer ${
                        pageSubTab === 'content'
                          ? 'border-[#FF8200] text-[#FF8200]'
                          : 'border-transparent text-[#252525]/60'
                      }`}
                    >
                      Conteúdo Base ({editorLang.toUpperCase()})
                    </button>
                    <button
                      type="button"
                      onClick={() => setPageSubTab('banners')}
                      className={`pb-3 text-xs font-semibold border-b-2 cursor-pointer ${
                        pageSubTab === 'banners'
                          ? 'border-[#FF8200] text-[#FF8200]'
                          : 'border-transparent text-[#252525]/60'
                      }`}
                    >
                      Banners & Imagens
                    </button>
                    <button
                      type="button"
                      onClick={() => setPageSubTab('sections')}
                      className={`pb-3 text-xs font-semibold border-b-2 cursor-pointer ${
                        pageSubTab === 'sections'
                          ? 'border-[#FF8200] text-[#FF8200]'
                          : 'border-transparent text-[#252525]/60'
                      }`}
                    >
                      Secções Dinâmicas ({(content.customSections[activePageKey] || []).length})
                    </button>
                  </div>

                  {pageSubTab === 'content' && activePageKey === 'home' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          Título Principal da Hero ({editorLang.toUpperCase()})
                        </label>
                        <textarea
                          rows={2}
                          value={content.hero.title[editorLang]}
                          onChange={(e) =>
                            setContent({
                              ...content,
                              hero: {
                                ...content.hero,
                                title: { ...content.hero.title, [editorLang]: e.target.value }
                              }
                            })
                          }
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-sm font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          Descrição da Hero ({editorLang.toUpperCase()})
                        </label>
                        <textarea
                          rows={3}
                          value={content.hero.description[editorLang]}
                          onChange={(e) =>
                            setContent({
                              ...content,
                              hero: {
                                ...content.hero,
                                description: { ...content.hero.description, [editorLang]: e.target.value }
                              }
                            })
                          }
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          Título Quem Somos ({editorLang.toUpperCase()})
                        </label>
                        <input
                          type="text"
                          value={content.pages.home.aboutTitle[editorLang]}
                          onChange={(e) =>
                            setContent({
                              ...content,
                              pages: {
                                ...content.pages,
                                home: {
                                  ...content.pages.home,
                                  aboutTitle: { ...content.pages.home.aboutTitle, [editorLang]: e.target.value }
                                }
                              }
                            })
                          }
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          Texto Quem Somos ({editorLang.toUpperCase()})
                        </label>
                        <textarea
                          rows={3}
                          value={content.pages.home.aboutDescription[editorLang]}
                          onChange={(e) =>
                            setContent({
                              ...content,
                              pages: {
                                ...content.pages,
                                home: {
                                  ...content.pages.home,
                                  aboutDescription: {
                                    ...content.pages.home.aboutDescription,
                                    [editorLang]: e.target.value
                                  }
                                }
                              }
                            })
                          }
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                        />
                      </div>
                    </div>
                  )}

                  {pageSubTab === 'content' && activePageKey === 'about' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          Título da Página ({editorLang.toUpperCase()})
                        </label>
                        <input
                          type="text"
                          value={content.pages.about.title[editorLang]}
                          onChange={(e) =>
                            setContent({
                              ...content,
                              pages: {
                                ...content.pages,
                                about: {
                                  ...content.pages.about,
                                  title: { ...content.pages.about.title, [editorLang]: e.target.value }
                                }
                              }
                            })
                          }
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          Título da Missão ({editorLang.toUpperCase()})
                        </label>
                        <input
                          type="text"
                          value={content.pages.about.missionTitle[editorLang]}
                          onChange={(e) =>
                            setContent({
                              ...content,
                              pages: {
                                ...content.pages,
                                about: {
                                  ...content.pages.about,
                                  missionTitle: { ...content.pages.about.missionTitle, [editorLang]: e.target.value }
                                }
                              }
                            })
                          }
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          Texto da Missão ({editorLang.toUpperCase()})
                        </label>
                        <textarea
                          rows={4}
                          value={content.pages.about.missionText[editorLang]}
                          onChange={(e) =>
                            setContent({
                              ...content,
                              pages: {
                                ...content.pages,
                                about: {
                                  ...content.pages.about,
                                  missionText: { ...content.pages.about.missionText, [editorLang]: e.target.value }
                                }
                              }
                            })
                          }
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                        />
                      </div>
                    </div>
                  )}

                  {pageSubTab === 'content' &&
                    (activePageKey === 'energy' ||
                      activePageKey === 'engineering' ||
                      activePageKey === 'services' ||
                      activePageKey === 'contact') && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold mb-1">
                            Título da Página ({editorLang.toUpperCase()})
                          </label>
                          <input
                            type="text"
                            value={content.pages[activePageKey].title[editorLang]}
                            onChange={(e) =>
                              setContent({
                                ...content,
                                pages: {
                                  ...content.pages,
                                  [activePageKey]: {
                                    ...content.pages[activePageKey],
                                    title: { ...content.pages[activePageKey].title, [editorLang]: e.target.value }
                                  }
                                }
                              })
                            }
                            className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold mb-1">
                            Subtítulo ({editorLang.toUpperCase()})
                          </label>
                          <textarea
                            rows={3}
                            value={content.pages[activePageKey].subtitle[editorLang]}
                            onChange={(e) =>
                              setContent({
                                ...content,
                                pages: {
                                  ...content.pages,
                                  [activePageKey]: {
                                    ...content.pages[activePageKey],
                                    subtitle: { ...content.pages[activePageKey].subtitle, [editorLang]: e.target.value }
                                  }
                                }
                              })
                            }
                            className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                          />
                        </div>
                      </div>
                    )}

                  {pageSubTab === 'banners' && (
                    <div className="space-y-6">
                      {activePageKey === 'home' ? (
                        <>
                          {renderUploadDropzone('Imagem da Hero Principal', content.hero.image, (url) =>
                            setContent({
                              ...content,
                              hero: { ...content.hero, image: url },
                              banners: { ...content.banners, home: url }
                            })
                          )}
                          {renderUploadDropzone('Card Energy Solutions', content.sectionImages.cardEnergy, (url) =>
                            setContent({
                              ...content,
                              sectionImages: { ...content.sectionImages, cardEnergy: url }
                            })
                          )}
                          {renderUploadDropzone(
                            'Card Engineering Solutions',
                            content.sectionImages.cardEngineering,
                            (url) =>
                              setContent({
                                ...content,
                                sectionImages: { ...content.sectionImages, cardEngineering: url }
                              })
                          )}
                          {renderUploadDropzone(
                            'Faixa Tecnológica CTA (Home)',
                            content.sectionImages.homeCtaBanner,
                            (url) =>
                              setContent({
                                ...content,
                                sectionImages: { ...content.sectionImages, homeCtaBanner: url }
                              })
                          )}
                        </>
                      ) : (
                        <>
                          {renderUploadDropzone(
                            'Banner de Cabeçalho da Página',
                            content.banners[activePageKey] || defaultBanners.energy,
                            (url) =>
                              setContent({
                                ...content,
                                banners: { ...content.banners, [activePageKey]: url }
                              })
                          )}
                          {activePageKey === 'about' &&
                            renderUploadDropzone(
                              'Foto da Equipa / Obra Modular',
                              content.sectionImages.aboutTeam,
                              (url) =>
                                setContent({
                                  ...content,
                                  sectionImages: { ...content.sectionImages, aboutTeam: url }
                                })
                            )}
                        </>
                      )}
                    </div>
                  )}

                  {pageSubTab === 'sections' && (
                    <SectionBuilderPanel
                      sections={content.customSections[activePageKey] || []}
                      editorLang={editorLang}
                      onChange={(next) =>
                        setContent({
                          ...content,
                          customSections: { ...content.customSections, [activePageKey]: next }
                        })
                      }
                      renderUploadDropzone={renderUploadDropzone}
                    />
                  )}
                </div>

                {/* Right Sidebar: Page Selector */}
                <div className="bg-white rounded-[10px] border border-[#E9E9E9] p-5 space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#252525]/60">
                    Selecionar Página
                  </h3>
                  <div className="space-y-1.5">
                    {(
                      [
                        { key: 'home', label: 'Página Inicial' },
                        { key: 'about', label: 'Sobre Nós' },
                        { key: 'energy', label: 'Soluções de Energia' },
                        { key: 'engineering', label: 'Soluções de Engenharia' },
                        { key: 'services', label: 'Serviços' },
                        { key: 'contact', label: 'Contactos' }
                      ] as { key: DynamicPageKey; label: string }[]
                    ).map((p) => (
                      <button
                        key={p.key}
                        type="button"
                        onClick={() => setActivePageKey(p.key)}
                        className={`w-full text-left px-3 py-2 rounded-[8px] text-xs font-semibold cursor-pointer transition-colors ${
                          activePageKey === p.key
                            ? 'bg-[#FF8200] text-white'
                            : 'bg-[#F8F9FA] text-[#101010] hover:bg-[#E9E9E9]/60'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[#E9E9E9] space-y-3">
                    <h4 className="text-xs font-bold text-[#101010]">Outros Banners</h4>
                    {renderUploadDropzone('Banner Projetos', content.banners.projects, (url) =>
                      setContent({ ...content, banners: { ...content.banners, projects: url } })
                    )}
                    {renderUploadDropzone('Banner Blog', content.banners.blog || defaultBanners.energy, (url) =>
                      setContent({ ...content, banners: { ...content.banners, blog: url } })
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 4. PROJETOS */}
          {activeNav === 'projects' && (
            <div className="w-full">
              {!editingProject ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-xl font-bold text-[#101010]">Projetos Oficiais</h1>
                      <p className="text-xs text-[#252525]/60">Gerir obras, métricas e fotografias do portfólio.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCreatingProject(true);
                        setEditingProject({
                          id: 'projeto-' + Date.now(),
                          title: 'Novo Projeto Solar',
                          tag: 'Energia Solar',
                          tagEn: 'Solar Energy',
                          location: 'Maputo, Moçambique',
                          locationEn: 'Maputo, Mozambique',
                          client: 'Cliente',
                          year: '2026',
                          category: 'Energia Solar',
                          categoryEn: 'Solar Energy',
                          coverImage: '/lecasu/hero-home-v4.jpg',
                          stat1Value: '10 kWp',
                          stat1Label: 'Potência',
                          stat1LabelEn: 'Capacity',
                          stat2Value: '15 kWh',
                          stat2Label: 'Armazenamento',
                          stat2LabelEn: 'Storage',
                          stat3Value: '100%',
                          stat3Label: 'Autonomia',
                          stat3LabelEn: 'Autonomy',
                          overview: { pt: 'Descrição do projeto...', en: 'Project description...' },
                          challenge: { pt: '', en: '' },
                          solution: { pt: '', en: '' },
                          results: { pt: ['Conclusão com sucesso'], en: ['Successfully commissioned'] },
                          technicalSpecs: [],
                          gallery: []
                        });
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#FF8200] hover:bg-[#FFAA42] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="size-4" />
                      <span>Novo Projeto</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredProjects.map((proj) => (
                      <div
                        key={proj.id}
                        className="bg-white rounded-[10px] border border-[#E9E9E9] p-[10px] flex flex-col justify-between"
                      >
                        <div>
                          <div className="aspect-[16/9] rounded-[8px] overflow-hidden bg-[#101010] mb-3">
                            <img src={proj.coverImage} alt={proj.title} className="w-full h-full object-cover" />
                          </div>
                          <span className="text-[11px] font-bold text-[#FF8200]">{proj.client}</span>
                          <h3 className="font-bold text-sm text-[#101010] mt-0.5 line-clamp-1">{proj.title}</h3>
                          <p className="text-xs text-[#252525]/60 mt-1">
                            {proj.stat1Value} • {proj.stat2Value} • {proj.stat3Value}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#E9E9E9]">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingProject(proj);
                              setIsCreatingProject(false);
                            }}
                            className="text-xs font-semibold text-[#101010] hover:text-[#FF8200] cursor-pointer"
                          >
                            Editar Ficha
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`Remover projeto "${proj.title}"?`)) {
                                const next = {
                                  ...content,
                                  projects: content.projects.filter((p) => p.id !== proj.id)
                                };
                                setContent(next);
                                saveContentToServer(next);
                              }
                            }}
                            className="text-xs text-red-600 hover:underline cursor-pointer"
                          >
                            Remover
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="mb-3">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProject(null);
                        setIsCreatingProject(false);
                      }}
                      className="text-xs font-semibold text-[#252525]/60 hover:text-[#101010] cursor-pointer"
                    >
                      ← Voltar aos Projetos
                    </button>
                  </div>
                  {renderActionHeader(
                    editingProject.title,
                    (v) => setEditingProject({ ...editingProject, title: v }),
                    `#project/${editingProject.id}`
                  )}
                  <div className="grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-6 items-start">
                    <div className="bg-white rounded-[10px] border border-[#E9E9E9] p-5 space-y-4">
                      {renderUploadDropzone('Imagem de Capa do Projeto', editingProject.coverImage, (url) =>
                        setEditingProject({ ...editingProject, coverImage: url })
                      )}
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          Visão Geral ({editorLang.toUpperCase()})
                        </label>
                        <textarea
                          rows={4}
                          value={editingProject.overview[editorLang]}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              overview: { ...editingProject.overview, [editorLang]: e.target.value }
                            })
                          }
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                        />
                      </div>
                    </div>
                    <div className="bg-white rounded-[10px] border border-[#E9E9E9] p-5 space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#252525]/70 mb-1">Cliente</label>
                        <input
                          type="text"
                          value={editingProject.client}
                          onChange={(e) => setEditingProject({ ...editingProject, client: e.target.value })}
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#252525]/70 mb-1">Ano</label>
                        <input
                          type="text"
                          value={editingProject.year}
                          onChange={(e) => setEditingProject({ ...editingProject, year: e.target.value })}
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#252525]/70 mb-1">Métrica 1</label>
                        <input
                          type="text"
                          value={editingProject.stat1Value}
                          onChange={(e) => setEditingProject({ ...editingProject, stat1Value: e.target.value })}
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#252525]/70 mb-1">Métrica 2</label>
                        <input
                          type="text"
                          value={editingProject.stat2Value}
                          onChange={(e) => setEditingProject({ ...editingProject, stat2Value: e.target.value })}
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#252525]/70 mb-1">Métrica 3</label>
                        <input
                          type="text"
                          value={editingProject.stat3Value}
                          onChange={(e) => setEditingProject({ ...editingProject, stat3Value: e.target.value })}
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs font-bold"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 5. MEDIA LIBRARY */}
          {activeNav === 'media' && (
            <div className="w-full space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl font-bold text-[#101010]">Biblioteca de Media</h1>
                  <p className="text-xs text-[#252525]/60">Todas as fotografias oficiais e imagens carregadas.</p>
                </div>
                <div className="flex items-center gap-2">
                  {(['all', 'uploads', 'lecasu'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setMediaFilter(tab)}
                      className={`px-3 py-1.5 rounded-[8px] text-xs font-semibold cursor-pointer ${
                        mediaFilter === tab
                          ? 'bg-[#101010] text-white'
                          : 'bg-white border border-[#E9E9E9] text-[#252525]'
                      }`}
                    >
                      {tab === 'all' ? 'Todas' : tab === 'uploads' ? 'Carregadas' : 'Oficiais'}
                    </button>
                  ))}
                  <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#FF8200] hover:bg-[#FFAA42] text-white text-xs font-semibold cursor-pointer">
                    <Upload className="size-3.5" />
                    <span>{uploadingImage ? 'A enviar...' : 'Carregar Imagem'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleImageUpload(file, () => loadMediaList());
                      }}
                    />
                  </label>
                </div>
              </div>

              {mediaLoading ? (
                <div className="py-20 text-center text-sm text-[#252525]/60">A carregar media...</div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {filteredMedia.map((item) => (
                    <div
                      key={item.url}
                      className="bg-white rounded-[10px] border border-[#E9E9E9] p-[10px] flex flex-col justify-between"
                    >
                      <div className="aspect-[16/10] rounded-[8px] overflow-hidden bg-[#101010] mb-2">
                        <img src={item.url} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-medium truncate" title={item.name}>
                          {item.name}
                        </span>
                        {item.folder === 'uploads' && (
                          <button
                            type="button"
                            onClick={() => handleDeleteMedia(item.url)}
                            className="text-[10px] text-red-600 hover:underline cursor-pointer shrink-0"
                          >
                            Apagar
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 5B. SERVIÇOS */}
          {activeNav === 'services' && (
            <div className="w-full">
              {renderActionHeader('Gestão de Serviços (Energia & Engenharia)', null, `#service/${editingServiceId}`)}
              <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 items-start">
                <div className="bg-white rounded-[10px] border border-[#E9E9E9] p-4 space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#252525]/60 block mb-2">
                    Serviços Oficiais
                  </span>
                  {Object.values(content.services).map((svc) => (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setEditingServiceId(svc.id)}
                      className={`w-full text-left px-3 py-2 rounded-[8px] text-xs font-semibold cursor-pointer transition-colors ${
                        editingServiceId === svc.id
                          ? 'bg-[#FF8200] text-white'
                          : 'bg-[#F8F9FA] text-[#101010] hover:bg-[#E9E9E9]/60'
                      }`}
                    >
                      {svc.title[editorLang]}
                    </button>
                  ))}
                </div>

                {content.services[editingServiceId] && (() => {
                  const svc = content.services[editingServiceId];
                  const updateSvc = (patch: Partial<ServiceItem>) =>
                    setContent({
                      ...content,
                      services: { ...content.services, [svc.id]: { ...svc, ...patch } }
                    });
                  return (
                    <div className="bg-white rounded-[10px] border border-[#E9E9E9] p-6 space-y-4">
                      {renderUploadDropzone('Fotografia do Serviço', svc.image, (url) => updateSvc({ image: url }))}
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          Título do Serviço ({editorLang.toUpperCase()})
                        </label>
                        <input
                          type="text"
                          value={svc.title[editorLang]}
                          onChange={(e) =>
                            updateSvc({ title: { ...svc.title, [editorLang]: e.target.value } })
                          }
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-sm font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          Visão Geral ({editorLang.toUpperCase()})
                        </label>
                        <textarea
                          rows={4}
                          value={svc.overview[editorLang]}
                          onChange={(e) =>
                            updateSvc({ overview: { ...svc.overview, [editorLang]: e.target.value } })
                          }
                          className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                        />
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          )}

          {/* 6. DEFINIÇÕES / CONTACTOS */}
          {activeNav === 'settings' && (
            <div className="w-full">
              {renderActionHeader('Definições & Contactos Oficiais', null, '#contact')}
              <div className="bg-white rounded-[10px] border border-[#E9E9E9] p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Telefone Oficial</label>
                    <input
                      type="text"
                      value={content.contacts.phone}
                      onChange={(e) =>
                        setContent({ ...content, contacts: { ...content.contacts, phone: e.target.value } })
                      }
                      className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">E-mail Corporativo</label>
                    <input
                      type="email"
                      value={content.contacts.email}
                      onChange={(e) =>
                        setContent({ ...content, contacts: { ...content.contacts, email: e.target.value } })
                      }
                      className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold mb-1">Endereço da Sede</label>
                    <input
                      type="text"
                      value={content.contacts.address}
                      onChange={(e) =>
                        setContent({ ...content, contacts: { ...content.contacts, address: e.target.value } })
                      }
                      className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Horário ({editorLang.toUpperCase()})</label>
                    <input
                      type="text"
                      value={content.contacts.workingHours[editorLang]}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          contacts: {
                            ...content.contacts,
                            workingHours: { ...content.contacts.workingHours, [editorLang]: e.target.value }
                          }
                        })
                      }
                      className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      Texto do Rodapé ({editorLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={content.footer.description[editorLang]}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          footer: {
                            ...content.footer,
                            description: { ...content.footer.description, [editorLang]: e.target.value }
                          }
                        })
                      }
                      className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold mb-1">
                      Copyright do Rodapé ({editorLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={content.footer.copyright[editorLang]}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          footer: {
                            ...content.footer,
                            copyright: { ...content.footer.copyright, [editorLang]: e.target.value }
                          }
                        })
                      }
                      className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Live Preview Modal */}
      {previewOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex flex-col p-4">
          <div className="bg-[#101010] text-white px-4 py-3 rounded-t-[10px] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#FF8200]">Pré-visualização ao Vivo</span>
              <span className="text-xs text-white/50">({previewHash})</span>
            </div>
            <div className="flex items-center gap-1.5">
              {[
                { id: 'desktop', icon: <Monitor className="size-3.5" /> },
                { id: 'tablet', icon: <Tablet className="size-3.5" /> },
                { id: 'mobile', icon: <Smartphone className="size-3.5" /> }
              ].map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setPreviewDevice(d.id as any)}
                  className={`p-1.5 rounded-[6px] cursor-pointer ${
                    previewDevice === d.id ? 'bg-[#FF8200] text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {d.icon}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="ml-3 p-1.5 rounded-[6px] bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>
          <div className="flex-1 bg-[#E9E9E9] p-4 rounded-b-[10px] flex justify-center overflow-auto">
            <div
              className={`bg-white h-full rounded-[8px] overflow-hidden shadow-2xl transition-all ${
                previewDevice === 'mobile' ? 'w-[390px]' : previewDevice === 'tablet' ? 'w-[768px]' : 'w-full'
              }`}
            >
              <iframe src={`/${previewHash}`} title="Preview" className="w-full h-full border-0" />
            </div>
          </div>
        </div>
      )}

      {/* Media Library Modal */}
      <MediaLibraryModal
        isOpen={mediaModalOpen}
        onClose={() => setMediaModalOpen(false)}
        onSelect={(url) => mediaCallback?.(url)}
        onUploadFile={handleImageUpload}
        uploading={uploadingImage}
        token={token}
      />
    </div>
  );
}
