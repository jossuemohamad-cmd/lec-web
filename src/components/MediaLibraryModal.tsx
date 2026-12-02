import { useEffect, useState } from 'react';

export interface MediaItem {
  url: string;
  name: string;
  folder: 'uploads' | 'lecasu';
  size: number;
}

interface MediaLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  onUploadFile: (file: File, onDone: (url: string) => void) => Promise<void>;
  uploading: boolean;
  token: string | null;
}

export function MediaLibraryModal({
  isOpen,
  onClose,
  onSelect,
  onUploadFile,
  uploading,
  token
}: MediaLibraryModalProps) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<'all' | 'uploads' | 'lecasu'>('all');
  const [search, setSearch] = useState('');

  const loadMedia = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/cms.php?action=list_media&t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.items)) {
          setItems(data.items);
        }
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadMedia();
    }
  }, [isOpen]);

  const handleDelete = async (url: string) => {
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
        setItems((prev) => prev.filter((item) => item.url !== url));
      }
    } catch {
      // ignore
    }
  };

  if (!isOpen) return null;

  const filtered = items.filter((item) => {
    if (filter !== 'all' && item.folder !== filter) return false;
    if (search.trim() && !item.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-[10px] w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden border border-[#E9E9E9]">
        {/* Header */}
        <div className="px-6 py-4 bg-[#101010] text-white flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold">Biblioteca de Media LECASU</h3>
            <p className="text-xs text-white/60">Selecione uma imagem existente ou faça upload de uma nova foto.</p>
          </div>
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-[8px] bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
          >
            Fechar
          </button>
        </div>

        {/* Toolbar */}
        <div className="px-6 py-3 bg-[#F8F9FA] border-b border-[#E9E9E9] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {(['all', 'uploads', 'lecasu'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-semibold cursor-pointer transition-colors ${
                  filter === tab
                    ? 'bg-[#FF8200] text-white'
                    : 'bg-white border border-[#E9E9E9] text-[#252525] hover:bg-[#E9E9E9]/50'
                }`}
              >
                {tab === 'all' ? 'Todas' : tab === 'uploads' ? 'Carregadas' : 'Oficiais (/lecasu)'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Pesquisar ficheiro..."
              className="px-3 py-1.5 rounded-[8px] border border-[#E9E9E9] text-xs bg-white text-[#101010] w-44"
            />
            <label className="cursor-pointer px-3 py-1.5 rounded-[8px] bg-[#101010] hover:bg-[#252525] text-white text-xs font-semibold transition-colors">
              {uploading ? 'A enviar...' : '+ Novo Upload'}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    await onUploadFile(file, (url) => {
                      loadMedia();
                      onSelect(url);
                      onClose();
                    });
                  }
                }}
              />
            </label>
          </div>
        </div>

        {/* Grid */}
        <div className="p-6 overflow-y-auto flex-1">
          {loading ? (
            <div className="py-16 text-center text-sm text-[#252525]/60">A carregar imagens...</div>
          ) : filtered.length === 0 ? (
            <div className="py-16 text-center text-sm text-[#252525]/60">Nenhuma imagem encontrada.</div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {filtered.map((item) => (
                <div
                  key={item.url}
                  className="group relative rounded-[10px] border border-[#E9E9E9] p-[10px] bg-white hover:border-[#FF8200] transition-all flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelect(item.url);
                      onClose();
                    }}
                    className="aspect-[16/10] w-full rounded-[8px] overflow-hidden bg-[#101010] mb-2 cursor-pointer"
                  >
                    <img
                      src={item.url}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      loading="lazy"
                    />
                  </button>
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-medium text-[#101010] truncate" title={item.name}>
                      {item.name}
                    </span>
                    {item.folder === 'uploads' && (
                      <button
                        type="button"
                        onClick={() => handleDelete(item.url)}
                        className="text-[10px] text-red-600 hover:underline shrink-0 cursor-pointer"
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
      </div>
    </div>
  );
}
