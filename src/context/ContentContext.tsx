import React, { createContext, useContext, useState, useEffect } from 'react';
import { projectsData as fallbackProjectsData, type ProjectDetail } from '../data/projectsData';
import { servicesData as fallbackServicesData, type ServiceItem } from '../data/servicesData';

export interface BilingualText {
  pt: string;
  en: string;
}

export interface SiteHero {
  title: BilingualText;
  description: BilingualText;
  image: string;
  installedCount?: number;
  savingsCount?: number;
  ratingCount?: number;
}

export interface SiteContacts {
  address: string;
  phone: string;
  email: string;
  workingHours: BilingualText;
}

export interface SiteBanners {
  home: string;
  about: string;
  energy: string;
  engineering: string;
  projects: string;
  services: string;
  contact: string;
  blog?: string;
}

export interface SectionImages {
  cardEnergy: string;
  cardEngineering: string;
  homeCtaBanner: string;
  aboutTeam: string;
}

export interface SitePages {
  home: {
    aboutTitle: BilingualText;
    aboutDescription: BilingualText;
    energyCardTitle: BilingualText;
    energyCardDesc: BilingualText;
    engineeringCardTitle: BilingualText;
    engineeringCardDesc: BilingualText;
    howItWorksTitle: BilingualText;
    whyLecasuTitle: BilingualText;
    ctaBannerTitle: BilingualText;
    ctaBannerButton: BilingualText;
  };
  about: {
    title: BilingualText;
    missionTitle: BilingualText;
    missionText: BilingualText;
    strategyTitle: BilingualText;
    strategyText: BilingualText;
    teamTitle: BilingualText;
    teamText: BilingualText;
  };
  energy: {
    title: BilingualText;
    subtitle: BilingualText;
  };
  engineering: {
    title: BilingualText;
    subtitle: BilingualText;
  };
  services: {
    title: BilingualText;
    subtitle: BilingualText;
  };
  contact: {
    title: BilingualText;
    subtitle: BilingualText;
  };
}

export type DynamicSectionType = 'split_media' | 'cta_banner' | 'cards_grid' | 'gallery' | 'rich_text';
export type DynamicSectionBg = 'white' | 'light' | 'dark' | 'blue' | 'orange';
export type DynamicPageKey = 'home' | 'about' | 'energy' | 'engineering' | 'services' | 'contact';

export interface DynamicSectionItem {
  id: string;
  title: BilingualText;
  description: BilingualText;
  image: string;
  link?: string;
}

export interface DynamicSection {
  id: string;
  type: DynamicSectionType;
  visible: boolean;
  style: {
    background: DynamicSectionBg;
    padding: 'sm' | 'md' | 'lg';
    imagePosition: 'left' | 'right';
    align: 'left' | 'center';
  };
  title: BilingualText;
  subtitle: BilingualText;
  body: BilingualText;
  buttonText: BilingualText;
  buttonLink: string;
  image: string;
  items: DynamicSectionItem[];
}

export type CustomSectionsMap = Record<DynamicPageKey, DynamicSection[]>;

export interface FooterContent {
  description: BilingualText;
  copyright: BilingualText;
}

export interface BlogBlock {
  id: string;
  type: 'text' | 'image';
  heading?: BilingualText;
  body?: BilingualText;
  imageUrl?: string;
  caption?: BilingualText;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: BilingualText;
  excerpt: BilingualText;
  content: BilingualText;
  blocks?: BlogBlock[];
  category: BilingualText;
  tags?: string[];
  coverImage: string;
  author: string;
  date: string;
  time?: string;
  published: boolean;
  publishedPt?: boolean;
  publishedEn?: boolean;
  seo?: {
    metaTitle: BilingualText;
    metaDescription: BilingualText;
  };
}

export interface ContentContextType {
  hero: SiteHero;
  contacts: SiteContacts;
  banners: SiteBanners;
  sectionImages: SectionImages;
  pages: SitePages;
  customSections: CustomSectionsMap;
  footer: FooterContent;
  servicesMap: Record<string, ServiceItem>;
  blogPosts: BlogPost[];
  projects: ProjectDetail[];
  projectsMap: Record<string, ProjectDetail>;
  refreshContent: () => Promise<void>;
}

export const defaultHero: SiteHero = {
  title: {
    pt: "Energia que\nfaz diferença",
    en: "Energy that\nmakes a difference"
  },
  description: {
    pt: "Acreditamos que a energia pode transformar vidas. Por isso, trabalhamos para levar soluções energéticas a empresas, famílias e comunidades, contribuindo para novas oportunidades e um futuro mais digno.",
    en: "We believe energy transforms lives. That is why we work to bring renewable energy solutions to enterprises, families and communities, unlocking opportunities and a more dignified future."
  },
  image: "/lecasu/hero-home-v4.jpg",
  installedCount: 25,
  savingsCount: 12,
  ratingCount: 4
};

export const defaultContacts: SiteContacts = {
  address: "Rua da Mozal, Matola-Rio, 1115",
  phone: "+258 85 550 0255",
  email: "info@lecasu.co.mz",
  workingHours: {
    pt: "Segunda a Sexta: 08:00 - 17:00",
    en: "Monday to Friday: 08:00 - 17:00"
  }
};

export const defaultBanners: SiteBanners = {
  home: "/lecasu/hero-home-v4.jpg",
  about: "/lecasu/hero-energy-v2.jpg",
  energy: "/lecasu/hero-energy-v2.jpg",
  engineering: "/lecasu/hero-energy-v2.jpg",
  projects: "/lecasu/hero-energy-v2.jpg",
  services: "/lecasu/hero-energy-v2.jpg",
  contact: "/lecasu/hero-energy-v2.jpg",
  blog: "/lecasu/hero-energy-v2.jpg"
};

export const defaultSectionImages: SectionImages = {
  cardEnergy: "/lecasu/card-energy-solutions-v2.jpg",
  cardEngineering: "/lecasu/card-engineering-solutions-v2.jpg",
  homeCtaBanner: "/lecasu/hero-energy-v2.jpg",
  aboutTeam: "/lecasu/about-team.jpeg"
};

export const defaultPages: SitePages = {
  home: {
    aboutTitle: { pt: "Quem Somos", en: "About Us" },
    aboutDescription: {
      pt: "A LECASU LDA é uma empresa de engenharia especializada em energia solar fotovoltaica, infraestruturas eléctricas críticas e sistemas autónomos em Moçambique.",
      en: "LECASU LDA is an engineering company specialized in solar photovoltaic energy, critical electrical infrastructure, and autonomous systems in Mozambique."
    },
    energyCardTitle: { pt: "Energy Solutions", en: "Energy Solutions" },
    energyCardDesc: {
      pt: "Sistemas solares fotovoltaicos, soluções híbridas, armazenamento BESS e mini-redes.",
      en: "Solar photovoltaic systems, hybrid solutions, BESS storage, and mini-grids."
    },
    engineeringCardTitle: { pt: "Engineering Solutions", en: "Engineering Solutions" },
    engineeringCardDesc: {
      pt: "Engenharia eléctrica, automação, instalações especiais e infraestruturas críticas.",
      en: "Electrical engineering, automation, special installations, and critical infrastructure."
    },
    howItWorksTitle: { pt: "Como Funciona", en: "How It Works" },
    whyLecasuTitle: { pt: "Porquê a LECASU", en: "Why LECASU" },
    ctaBannerTitle: {
      pt: "Soluções energéticas e de engenharia concebidas para fiabilidade contínua",
      en: "Energy and engineering solutions built for continuous reliability"
    },
    ctaBannerButton: { pt: "Solicitar Proposta", en: "Request Proposal" }
  },
  about: {
    title: { pt: "Sobre Nós", en: "About Us" },
    missionTitle: { pt: "Descarbonização é a nossa Missão", en: "Decarbonization is our Mission" },
    missionText: {
      pt: "A LECASU LDA actua em todo o território moçambicano no desenvolvimento, fornecimento e comissionamento de soluções fotovoltaicas e engenharia eléctrica de elevada fiabilidade.",
      en: "LECASU LDA operates across Mozambique in developing, supplying, and commissioning high-reliability photovoltaic solutions and electrical engineering."
    },
    strategyTitle: { pt: "Tecnologia e Estratégia", en: "Technology & Strategy" },
    strategyText: {
      pt: "Alinhamos engenharia de precisão com sustentabilidade operacional para reduzir custos energéticos.",
      en: "We align precision engineering with operational sustainability to lower energy expenses."
    },
    teamTitle: { pt: "Equipa Técnica Especializada", en: "Specialized Engineering Team" },
    teamText: {
      pt: "Engenheiros e técnicos certificados dedicados à entrega chave-na-mão e suporte contínuo.",
      en: "Certified engineers and technicians dedicated to turnkey delivery and continuous support."
    }
  },
  energy: {
    title: { pt: "Soluções de Energia", en: "Energy Solutions" },
    subtitle: {
      pt: "Geração solar fotovoltaica, sistemas híbridos, armazenamento de energia e mini-redes autónomas.",
      en: "Solar photovoltaic generation, hybrid systems, energy storage, and standalone mini-grids."
    }
  },
  engineering: {
    title: { pt: "Soluções de Engenharia", en: "Engineering Solutions" },
    subtitle: {
      pt: "Projectos de engenharia eléctrica, automação, instalações especiais e protecção de infra-estruturas críticas.",
      en: "Electrical engineering, automation, special systems, and critical infrastructure protection."
    }
  },
  services: {
    title: { pt: "Serviços", en: "Services" },
    subtitle: {
      pt: "Engenharia, energia solar e sistemas integrados para empresas, instituições e comunidades.",
      en: "Engineering, solar energy, and integrated systems for businesses, institutions, and communities."
    }
  },
  contact: {
    title: { pt: "Contactos", en: "Contact Us" },
    subtitle: {
      pt: "Fale com a nossa equipa técnica para estudos, orçamentos e suporte especializado.",
      en: "Speak with our technical team for studies, quotes, and specialized support."
    }
  }
};

export const defaultCustomSections: CustomSectionsMap = {
  home: [],
  about: [],
  energy: [],
  engineering: [],
  services: [],
  contact: []
};

export const defaultFooter: FooterContent = {
  description: {
    pt: 'Engenharia eléctrica e soluções de energia solar fotovoltaica em Moçambique.',
    en: 'Electrical engineering and solar photovoltaic energy solutions in Mozambique.'
  },
  copyright: {
    pt: '© 2026 LECASU LDA. Todos os direitos reservados.',
    en: '© 2026 LECASU LDA. All rights reserved.'
  }
};

const fallbackProjectsList = Object.values(fallbackProjectsData);

const ContentContext = createContext<ContentContextType>({
  hero: defaultHero,
  contacts: defaultContacts,
  banners: defaultBanners,
  sectionImages: defaultSectionImages,
  pages: defaultPages,
  customSections: defaultCustomSections,
  footer: defaultFooter,
  servicesMap: fallbackServicesData,
  blogPosts: [],
  projects: fallbackProjectsList,
  projectsMap: fallbackProjectsData,
  refreshContent: async () => {}
});

function readLocalCache(): any | null {
  try {
    const raw = localStorage.getItem('lecasu_dynamic_content');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeLocalCache(data: unknown) {
  try {
    localStorage.setItem('lecasu_dynamic_content', JSON.stringify(data));
  } catch {
    // Ignore quota errors
  }
}

function mergePages(rawPages: any): SitePages {
  return {
    home: { ...defaultPages.home, ...(rawPages?.home || {}) },
    about: { ...defaultPages.about, ...(rawPages?.about || {}) },
    energy: { ...defaultPages.energy, ...(rawPages?.energy || {}) },
    engineering: { ...defaultPages.engineering, ...(rawPages?.engineering || {}) },
    services: { ...defaultPages.services, ...(rawPages?.services || {}) },
    contact: { ...defaultPages.contact, ...(rawPages?.contact || {}) }
  };
}

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const cached = React.useMemo(() => readLocalCache(), []);

  const [hero, setHero] = useState<SiteHero>(() => cached?.hero || defaultHero);
  const [contacts, setContacts] = useState<SiteContacts>(() => cached?.contacts || defaultContacts);
  const [banners, setBanners] = useState<SiteBanners>(() => ({ ...defaultBanners, ...(cached?.banners || {}) }));
  const [sectionImages, setSectionImages] = useState<SectionImages>(() => ({ ...defaultSectionImages, ...(cached?.sectionImages || {}) }));
  const [pages, setPages] = useState<SitePages>(() => mergePages(cached?.pages));
  const [customSections, setCustomSections] = useState<CustomSectionsMap>(() => ({
    ...defaultCustomSections,
    ...(cached?.customSections || {})
  }));
  const [footer, setFooter] = useState<FooterContent>(() => ({ ...defaultFooter, ...(cached?.footer || {}) }));
  const [servicesMap, setServicesMap] = useState<Record<string, ServiceItem>>(() => ({
    ...fallbackServicesData,
    ...(cached?.services || {})
  }));
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => (Array.isArray(cached?.blogPosts) ? cached.blogPosts : []));
  const [projects, setProjects] = useState<ProjectDetail[]>(() =>
    Array.isArray(cached?.projects) && cached.projects.length > 0 ? cached.projects : fallbackProjectsList
  );

  const applyData = (data: any) => {
    if (!data || typeof data !== 'object') return;
    if (data.hero) setHero(data.hero);
    if (data.contacts) setContacts(data.contacts);
    if (data.banners) setBanners((prev) => ({ ...prev, ...data.banners }));
    if (data.sectionImages) setSectionImages((prev) => ({ ...prev, ...data.sectionImages }));
    if (data.pages) setPages(mergePages(data.pages));
    if (data.customSections) setCustomSections({ ...defaultCustomSections, ...data.customSections });
    if (data.footer) setFooter({ ...defaultFooter, ...data.footer });
    if (data.services && typeof data.services === 'object') {
      setServicesMap({ ...fallbackServicesData, ...data.services });
    }
    if (Array.isArray(data.blogPosts)) setBlogPosts(data.blogPosts);
    if (Array.isArray(data.projects) && data.projects.length > 0) setProjects(data.projects);
  };

  const refreshContent = async () => {
    try {
      const res = await fetch(`/api/cms.php?action=get_content&t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const text = await res.text();
        if (!text.trim().startsWith('<?php')) {
          const data = JSON.parse(text);
          applyData(data);
          writeLocalCache(data);
          return;
        }
      }
    } catch {
      // fallback
    }

    const local = readLocalCache();
    if (local) {
      applyData(local);
      return;
    }

    try {
      const staticRes = await fetch(`/data/site_content.json?t=${Date.now()}`, { cache: 'no-store' });
      if (staticRes.ok) {
        const data = await staticRes.json();
        applyData(data);
      }
    } catch {
      // Offline / default
    }
  };

  useEffect(() => {
    const handleUpdate = () => {
      const local = readLocalCache();
      if (local) applyData(local);
    };

    window.addEventListener('lecasu_content_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('lecasu_content_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  useEffect(() => {
    refreshContent();
  }, []);

  const projectsMap = React.useMemo(() => {
    const map: Record<string, ProjectDetail> = {};
    for (const p of projects) {
      map[p.id] = p;
    }
    return map;
  }, [projects]);

  return (
    <ContentContext.Provider
      value={{
        hero,
        contacts,
        banners,
        sectionImages,
        pages,
        customSections,
        footer,
        servicesMap,
        blogPosts,
        projects,
        projectsMap,
        refreshContent
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(ContentContext);
}
