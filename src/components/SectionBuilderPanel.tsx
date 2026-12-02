import React, { useState } from 'react';
import {
  Plus,
  ArrowUp,
  ArrowDown,
  Copy,
  Trash2,
  Eye,
  EyeOff,
  LayoutTemplate,
  Palette
} from 'lucide-react';
import type {
  DynamicSection,
  DynamicSectionBg,
  DynamicSectionItem,
  DynamicSectionType
} from '../context/ContentContext';

interface SectionBuilderPanelProps {
  sections: DynamicSection[];
  editorLang: 'pt' | 'en';
  onChange: (next: DynamicSection[]) => void;
  renderUploadDropzone: (label: string, value: string, onChange: (url: string) => void) => React.ReactNode;
}

const SECTION_TEMPLATES: { type: DynamicSectionType; label: string; desc: string }[] = [
  { type: 'split_media', label: 'Texto + Imagem (50/50)', desc: 'Coluna de texto e fotografia lado a lado' },
  { type: 'cta_banner', label: 'Faixa CTA / Destaque', desc: 'Banner de chamada à ação com fundo ou foto' },
  { type: 'cards_grid', label: 'Grelha de Cartões', desc: 'Cartões em 3 colunas com imagem e descrição' },
  { type: 'gallery', label: 'Galeria de Fotos', desc: 'Grelha fotográfica com legendas' },
  { type: 'rich_text', label: 'Bloco Editorial', desc: 'Título e texto livre formatado' }
];

export function SectionBuilderPanel({
  sections,
  editorLang,
  onChange,
  renderUploadDropzone
}: SectionBuilderPanelProps) {
  const [expandedId, setExpandedId] = useState<string | null>(sections[0]?.id || null);
  const [sectionTab, setSectionTab] = useState<Record<string, 'content' | 'style'>>({});

  const createSection = (type: DynamicSectionType): DynamicSection => {
    const baseId = 'sec-' + Date.now();
    const defaultItem: DynamicSectionItem = {
      id: 'item-' + Date.now(),
      title: { pt: 'Novo Cartão', en: 'New Card' },
      description: { pt: 'Descrição breve do item.', en: 'Short item description.' },
      image: '/lecasu/hero-energy-v2.jpg',
      link: '#contact'
    };

    return {
      id: baseId,
      type,
      visible: true,
      style: {
        background: type === 'cta_banner' ? 'dark' : 'white',
        padding: 'md',
        imagePosition: 'right',
        align: type === 'cta_banner' ? 'center' : 'left'
      },
      title: {
        pt: type === 'cta_banner' ? 'Pronto para começar o seu projeto?' : 'Nova Secção LECASU',
        en: type === 'cta_banner' ? 'Ready to start your project?' : 'New LECASU Section'
      },
      subtitle: {
        pt: 'Subtítulo descritivo da secção',
        en: 'Descriptive section subtitle'
      },
      body: {
        pt: 'Adicione aqui o conteúdo detalhado desta secção em Português.',
        en: 'Add the detailed content for this section in English.'
      },
      buttonText: {
        pt: type === 'cta_banner' || type === 'split_media' ? 'Falar Connosco' : '',
        en: type === 'cta_banner' || type === 'split_media' ? 'Contact Us' : ''
      },
      buttonLink: '#contact',
      image: '/lecasu/hero-energy-v2.jpg',
      items: type === 'cards_grid' || type === 'gallery' ? [defaultItem] : []
    };
  };

  const handleAdd = (type: DynamicSectionType) => {
    const created = createSection(type);
    onChange([...sections, created]);
    setExpandedId(created.id);
  };

  const moveSection = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= sections.length) return;
    const next = [...sections];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const duplicateSection = (sec: DynamicSection) => {
    const copy: DynamicSection = {
      ...JSON.parse(JSON.stringify(sec)),
      id: 'sec-' + Date.now()
    };
    onChange([...sections, copy]);
    setExpandedId(copy.id);
  };

  const updateSection = (id: string, patch: Partial<DynamicSection>) => {
    onChange(sections.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  return (
    <div className="space-y-5">
      {/* Add Section Template Bar */}
      <div className="p-4 rounded-[10px] bg-[#F8F9FA] border border-[#E9E9E9] space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#101010]">
          <Plus className="size-4 text-[#FF8200]" />
          <span>Adicionar Nova Secção (Elementor Pro)</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {SECTION_TEMPLATES.map((tpl) => (
            <button
              key={tpl.type}
              type="button"
              onClick={() => handleAdd(tpl.type)}
              className="p-3 rounded-[8px] bg-white border border-[#E9E9E9] hover:border-[#FF8200] text-left transition-colors cursor-pointer group"
            >
              <span className="text-xs font-bold text-[#101010] group-hover:text-[#FF8200] block">
                + {tpl.label}
              </span>
              <span className="text-[11px] text-[#252525]/60 block mt-0.5">{tpl.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Existing Dynamic Sections */}
      {sections.length === 0 ? (
        <div className="p-8 rounded-[10px] border border-dashed border-[#E9E9E9] text-center text-xs text-[#252525]/60">
          Esta página ainda não tem secções dinâmicas extra. Clique num dos modelos acima para adicionar.
        </div>
      ) : (
        <div className="space-y-3">
          {sections.map((sec, idx) => {
            const isOpen = expandedId === sec.id;
            const activeSub = sectionTab[sec.id] || 'content';
            const typeLabel = SECTION_TEMPLATES.find((t) => t.type === sec.type)?.label || sec.type;

            return (
              <div
                key={sec.id}
                className={`rounded-[10px] border bg-white overflow-hidden transition-colors ${
                  sec.visible ? 'border-[#E9E9E9]' : 'border-dashed border-[#E9E9E9] opacity-70'
                }`}
              >
                {/* Section Header */}
                <div className="px-4 py-3 bg-[#F8F9FA] border-b border-[#E9E9E9] flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : sec.id)}
                    className="flex items-center gap-2 text-left cursor-pointer"
                  >
                    <span className="px-2 py-0.5 rounded bg-[#101010] text-white text-[10px] font-bold">
                      {typeLabel}
                    </span>
                    <span className="text-xs font-bold text-[#101010] truncate max-w-xs">
                      {sec.title[editorLang] || 'Sem título'}
                    </span>
                  </button>

                  <div className="flex items-center gap-1 text-[#252525]/70">
                    <button
                      type="button"
                      onClick={() => moveSection(idx, -1)}
                      className="p-1.5 hover:text-[#101010] cursor-pointer"
                      title="Mover para cima"
                    >
                      <ArrowUp className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSection(idx, 1)}
                      className="p-1.5 hover:text-[#101010] cursor-pointer"
                      title="Mover para baixo"
                    >
                      <ArrowDown className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => duplicateSection(sec)}
                      className="p-1.5 hover:text-[#FF8200] cursor-pointer"
                      title="Duplicar secção"
                    >
                      <Copy className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => updateSection(sec.id, { visible: !sec.visible })}
                      className="p-1.5 hover:text-[#FF8200] cursor-pointer"
                      title={sec.visible ? 'Ocultar secção' : 'Mostrar secção'}
                    >
                      {sec.visible ? <Eye className="size-3.5" /> : <EyeOff className="size-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('Remover esta secção dinâmica?')) {
                          onChange(sections.filter((s) => s.id !== sec.id));
                        }
                      }}
                      className="p-1.5 hover:text-red-600 cursor-pointer"
                      title="Apagar secção"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>

                {/* Section Body */}
                {isOpen && (
                  <div className="p-4 space-y-4">
                    {/* Elementor Content vs Style Tabs */}
                    <div className="flex items-center gap-4 border-b border-[#E9E9E9]">
                      <button
                        type="button"
                        onClick={() => setSectionTab({ ...sectionTab, [sec.id]: 'content' })}
                        className={`pb-2.5 text-xs font-semibold flex items-center gap-1.5 border-b-2 cursor-pointer ${
                          activeSub === 'content'
                            ? 'border-[#FF8200] text-[#FF8200]'
                            : 'border-transparent text-[#252525]/60'
                        }`}
                      >
                        <LayoutTemplate className="size-3.5" />
                        <span>Conteúdo ({editorLang.toUpperCase()})</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSectionTab({ ...sectionTab, [sec.id]: 'style' })}
                        className={`pb-2.5 text-xs font-semibold flex items-center gap-1.5 border-b-2 cursor-pointer ${
                          activeSub === 'style'
                            ? 'border-[#FF8200] text-[#FF8200]'
                            : 'border-transparent text-[#252525]/60'
                        }`}
                      >
                        <Palette className="size-3.5" />
                        <span>Estilo & Layout</span>
                      </button>
                    </div>

                    {activeSub === 'content' ? (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-bold mb-1">
                            Título ({editorLang.toUpperCase()})
                          </label>
                          <input
                            type="text"
                            value={sec.title[editorLang]}
                            onChange={(e) =>
                              updateSection(sec.id, {
                                title: { ...sec.title, [editorLang]: e.target.value }
                              })
                            }
                            className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-sm font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold mb-1">
                            Subtítulo ({editorLang.toUpperCase()})
                          </label>
                          <input
                            type="text"
                            value={sec.subtitle[editorLang]}
                            onChange={(e) =>
                              updateSection(sec.id, {
                                subtitle: { ...sec.subtitle, [editorLang]: e.target.value }
                              })
                            }
                            className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                          />
                        </div>

                        {(sec.type === 'split_media' || sec.type === 'rich_text') && (
                          <div>
                            <label className="block text-xs font-bold mb-1">
                              Texto / Corpo ({editorLang.toUpperCase()})
                            </label>
                            <textarea
                              rows={4}
                              value={sec.body[editorLang]}
                              onChange={(e) =>
                                updateSection(sec.id, {
                                  body: { ...sec.body, [editorLang]: e.target.value }
                                })
                              }
                              className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                            />
                          </div>
                        )}

                        {(sec.type === 'split_media' || sec.type === 'cta_banner') &&
                          renderUploadDropzone('Imagem da Secção', sec.image, (url) =>
                            updateSection(sec.id, { image: url })
                          )}

                        {(sec.type === 'split_media' || sec.type === 'cta_banner' || sec.type === 'rich_text') && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-bold mb-1">
                                Texto do Botão ({editorLang.toUpperCase()})
                              </label>
                              <input
                                type="text"
                                value={sec.buttonText[editorLang]}
                                onChange={(e) =>
                                  updateSection(sec.id, {
                                    buttonText: { ...sec.buttonText, [editorLang]: e.target.value }
                                  })
                                }
                                placeholder="Ex: Saber Mais"
                                className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold mb-1">Destino do Botão</label>
                              <input
                                type="text"
                                value={sec.buttonLink}
                                onChange={(e) => updateSection(sec.id, { buttonLink: e.target.value })}
                                placeholder="#contact ou https://..."
                                className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs font-mono"
                              />
                            </div>
                          </div>
                        )}

                        {(sec.type === 'cards_grid' || sec.type === 'gallery') && (
                          <div className="space-y-3 pt-2 border-t border-[#E9E9E9]">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-[#101010]">
                                Itens ({sec.items.length})
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateSection(sec.id, {
                                    items: [
                                      ...sec.items,
                                      {
                                        id: 'item-' + Date.now(),
                                        title: { pt: 'Novo Item', en: 'New Item' },
                                        description: { pt: 'Descrição...', en: 'Description...' },
                                        image: '/lecasu/hero-energy-v2.jpg',
                                        link: ''
                                      }
                                    ]
                                  })
                                }
                                className="px-2.5 py-1 rounded-[6px] bg-[#FF8200] text-white text-[11px] font-semibold cursor-pointer"
                              >
                                + Adicionar Item
                              </button>
                            </div>

                            {sec.items.map((item, itemIdx) => (
                              <div
                                key={item.id}
                                className="p-3 rounded-[8px] bg-[#F8F9FA] border border-[#E9E9E9] space-y-2.5"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-[#252525]/70">
                                    Item #{itemIdx + 1}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateSection(sec.id, {
                                        items: sec.items.filter((it) => it.id !== item.id)
                                      })
                                    }
                                    className="text-[11px] text-red-600 cursor-pointer"
                                  >
                                    Remover
                                  </button>
                                </div>
                                {renderUploadDropzone('Imagem', item.image, (url) =>
                                  updateSection(sec.id, {
                                    items: sec.items.map((it) => (it.id === item.id ? { ...it, image: url } : it))
                                  })
                                )}
                                <input
                                  type="text"
                                  value={item.title[editorLang]}
                                  onChange={(e) =>
                                    updateSection(sec.id, {
                                      items: sec.items.map((it) =>
                                        it.id === item.id
                                          ? { ...it, title: { ...it.title, [editorLang]: e.target.value } }
                                          : it
                                      )
                                    })
                                  }
                                  placeholder="Título"
                                  className="w-full px-2.5 py-1.5 rounded-[6px] border border-[#E9E9E9] text-xs font-semibold bg-white"
                                />
                                {sec.type === 'cards_grid' && (
                                  <textarea
                                    rows={2}
                                    value={item.description[editorLang]}
                                    onChange={(e) =>
                                      updateSection(sec.id, {
                                        items: sec.items.map((it) =>
                                          it.id === item.id
                                            ? {
                                                ...it,
                                                description: { ...it.description, [editorLang]: e.target.value }
                                              }
                                            : it
                                        )
                                      })
                                    }
                                    placeholder="Descrição"
                                    className="w-full px-2.5 py-1.5 rounded-[6px] border border-[#E9E9E9] text-xs bg-white"
                                  />
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold mb-1.5">Cor de Fundo</label>
                          <select
                            value={sec.style.background}
                            onChange={(e) =>
                              updateSection(sec.id, {
                                style: { ...sec.style, background: e.target.value as DynamicSectionBg }
                              })
                            }
                            className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs bg-white"
                          >
                            <option value="white">Branco (#FFFFFF)</option>
                            <option value="light">Cinza Claro (#F8F9FA)</option>
                            <option value="dark">Escuro Corporativo (#101010)</option>
                            <option value="blue">Azul Marinho (#0F294A)</option>
                            <option value="orange">Laranja LECASU (#FF8200)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1.5">Espaçamento Vertical</label>
                          <select
                            value={sec.style.padding}
                            onChange={(e) =>
                              updateSection(sec.id, {
                                style: { ...sec.style, padding: e.target.value as 'sm' | 'md' | 'lg' }
                              })
                            }
                            className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs bg-white"
                          >
                            <option value="sm">Compacto</option>
                            <option value="md">Normal</option>
                            <option value="lg">Amplo</option>
                          </select>
                        </div>

                        {sec.type === 'split_media' && (
                          <div>
                            <label className="block text-xs font-bold mb-1.5">Posição da Imagem</label>
                            <select
                              value={sec.style.imagePosition}
                              onChange={(e) =>
                                updateSection(sec.id, {
                                  style: { ...sec.style, imagePosition: e.target.value as 'left' | 'right' }
                                })
                              }
                              className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs bg-white"
                            >
                              <option value="left">Esquerda</option>
                              <option value="right">Direita</option>
                            </select>
                          </div>
                        )}

                        <div>
                          <label className="block text-xs font-bold mb-1.5">Alinhamento do Texto</label>
                          <select
                            value={sec.style.align}
                            onChange={(e) =>
                              updateSection(sec.id, {
                                style: { ...sec.style, align: e.target.value as 'left' | 'center' }
                              })
                            }
                            className="w-full px-3 py-2 rounded-[8px] border border-[#E9E9E9] text-xs bg-white"
                          >
                            <option value="left">À Esquerda</option>
                            <option value="center">Centrado</option>
                          </select>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
