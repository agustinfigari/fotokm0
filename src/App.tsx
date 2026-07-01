import React, { useState, useRef, useEffect } from 'react';
import {
  Upload,
  Sliders,
  ChevronLeft,
  ChevronDown,
  Scissors,
  Loader2,
  Check,
  Trash2,
  Plus,
  Download,
  Image as ImageIcon,
  Layout,
  Box,
  Users,
  RotateCw,
} from 'lucide-react';

// ==========================================
// --- CONSTANTS & CONFIGURATION ---
// ==========================================

const MM_TO_PX = 3.78; // Aprox 96 DPI

const DEFAULT_POLAROID_SETTINGS = {
  brightness: 100,
  contrast: 100,
  shadows: 0,
  highlights: 100,
  cmyk: { c: 0, m: 0, y: 0, k: 0 },
  sizeMode: 'cover',
  customScale: 100,
  posMode: 'center',
  posOffset: { x: 0, y: 0 },
  filter: 'none',
  polaroidSize: 'chica',
  rotation: 0,
};

const theme = {
  bgApp: 'bg-[#0a0a0a]',
  bgSidebar: 'bg-[#141414]',
  bgCanvas: 'bg-[#1f1f1f]',
  textMain: 'text-[#ffffff]',
  textMuted: 'text-[#a0a0a0]',
  accentRed: 'bg-[#d11919]',
  accentRedHover: 'hover:bg-[#b01515]',
  accentText: 'text-[#d11919]',
  border: 'border-[#2a2a2a]',
  inputBg: 'bg-[#222222]',
};

const FC_PAPER_SIZES = {
  A4: { name: 'A4', w: 210 * MM_TO_PX, h: 297 * MM_TO_PX },
  A3: { name: 'A3', w: 297 * MM_TO_PX, h: 420 * MM_TO_PX },
  A5: { name: 'A5', w: 148 * MM_TO_PX, h: 210 * MM_TO_PX },
};

const FC_PHOTO_SIZES = {
  arg: { name: 'Pasaporte/DNI (4x4 cm)', w: 40 * MM_TO_PX, h: 40 * MM_TO_PX },
  us: { name: 'Pasaporte US (5x5 cm)', w: 50 * MM_TO_PX, h: 50 * MM_TO_PX },
  visa: {
    name: 'Visa Europea (3.5x4.5 cm)',
    w: 35 * MM_TO_PX,
    h: 45 * MM_TO_PX,
  },
  custom: { name: 'Custom', w: 40 * MM_TO_PX, h: 40 * MM_TO_PX },
};

const POLAROID_PAPER_SIZES = {
  '10x15': { name: '10x15 cm', w: 150 * MM_TO_PX, h: 100 * MM_TO_PX },
  '13x18': { name: '13x18 cm', w: 180 * MM_TO_PX, h: 130 * MM_TO_PX },
};

const POLAROID_CARD_SPECS = {
  chica: { outerW: 65, outerH: 85, innerW: 55, innerH: 55 },
  grande: { outerW: 65, outerH: 105, innerW: 55, innerH: 75 },
};

const CABINA_PAPER_SIZE = {
  name: '15x21 cm',
  w: 150 * MM_TO_PX,
  h: 210 * MM_TO_PX,
};

const DIAGRAMADOR_SIZES = {
  '10x15': { name: '10x15 cm', w: 150, h: 100 },
  '13x18': { name: '13x18 cm', w: 180, h: 130 },
  '15x21': { name: '15x21 cm', w: 210, h: 150 },
  '20x25': { name: '20x25 cm', w: 250, h: 200 },
  '20x30': { name: '20x30 cm', w: 300, h: 200 },
  '20x60': { name: '20x60 cm', w: 600, h: 200 },
  '20x70': { name: '20x70 cm', w: 700, h: 200 },
};

const SOUV_PAPER_SIZES = {
  A4: { name: 'A4', w: 210 * MM_TO_PX, h: 297 * MM_TO_PX },
  A3: { name: 'A3', w: 297 * MM_TO_PX, h: 420 * MM_TO_PX },
  A5: { name: 'A5', w: 148 * MM_TO_PX, h: 210 * MM_TO_PX },
};

const SOUV_PHOTO_SIZES = {
  '3x3': { name: '3x3 cm', w: 30 * MM_TO_PX, h: 30 * MM_TO_PX },
  '2x3': { name: '2x3 cm', w: 20 * MM_TO_PX, h: 30 * MM_TO_PX },
  '2x4': { name: '2x4 cm', w: 20 * MM_TO_PX, h: 40 * MM_TO_PX },
  custom: { name: 'Custom', w: 30 * MM_TO_PX, h: 30 * MM_TO_PX },
};

// ==========================================
// --- HOME VIEW COMPONENTS ---
// ==========================================

function DashboardCard({ data, onNavigate, disabled }) {
  return (
    <button
      onClick={() => !disabled && onNavigate(data.id)}
      className={`w-full h-64 rounded-xl flex flex-col items-center justify-center transition-all duration-300
        ${
          disabled
            ? 'bg-[#1a1a1a] opacity-50 cursor-not-allowed'
            : `${theme.bgSidebar} hover:bg-[#222] border ${theme.border} hover:border-[#d11919] shadow-lg hover:shadow-red-900/20`
        }
      `}
    >
      {data.icon}
      <span className="text-lg font-medium">{data.title}</span>
      {disabled && (
        <span className="text-xs text-gray-500 mt-2 px-3 py-1 bg-black rounded-full">
          Próximamente
        </span>
      )}
    </button>
  );
}

function HomeView({ onNavigate }) {
  const modules = [
    {
      id: 'fotocarne',
      title: 'Foto carné',
      icon: <ImageIcon className="w-8 h-8 mb-4 text-[#d11919]" />,
      size: 'large',
    },
    {
      id: 'diagramador',
      title: 'Diagramador de fotos',
      icon: <Layout className="w-8 h-8 mb-4 text-[#d11919]" />,
      size: 'large',
    },
    {
      id: 'polaroids',
      title: 'Polaroids',
      icon: <Box className="w-8 h-8 mb-4 text-[#d11919]" />,
      size: 'small',
    },
    {
      id: 'cabina',
      title: 'Foto Cabina',
      icon: <Users className="w-8 h-8 mb-4 text-[#d11919]" />,
      size: 'small',
    },
    {
      id: 'souvenirs',
      title: 'Diagramador de souvenirs',
      icon: <Box className="w-8 h-8 mb-4 text-[#d11919]" />,
      size: 'small',
    },
  ];

  return (
    <div
      className={`w-full h-full ${theme.bgCanvas} p-12 flex flex-col items-center overflow-y-auto`}
    >
      <div className="max-w-5xl w-full">
        <h1 className="text-3xl font-bold mb-10 text-center">
          Selecciona una herramienta
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          <div className="col-span-1 md:col-span-3">
            <DashboardCard data={modules[0]} onNavigate={onNavigate} />
          </div>
          <div className="col-span-1 md:col-span-3">
            <DashboardCard data={modules[1]} onNavigate={onNavigate} />
          </div>
          <div className="col-span-1 md:col-span-2">
            <DashboardCard data={modules[2]} onNavigate={onNavigate} />
          </div>
          <div className="col-span-1 md:col-span-2">
            <DashboardCard data={modules[3]} onNavigate={onNavigate} />
          </div>
          <div className="col-span-1 md:col-span-2">
            <DashboardCard data={modules[4]} onNavigate={onNavigate} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// --- SOUVENIRS APP ---
// ==========================================

function SouvenirsApp() {
  const [sourceImages, setSourceImages] = useState([]);

  const [paper, setPaper] = useState('A4');
  const [photoType, setPhotoType] = useState('3x3');
  const [customW, setCustomW] = useState(30);
  const [customH, setCustomH] = useState(30);

  const [selectedSourceId, setSelectedSourceId] = useState(null);
  const [selectedRenderIndex, setSelectedRenderIndex] = useState(null);

  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, imgX: 0, imgY: 0 });
  const sheetRefs = useRef({});
  const [isExporting, setIsExporting] = useState(false);
  const [deleteModal, setDeleteModal] = useState({
    open: false,
    sourceId: null,
  });

  const handleMultipleUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    const urls = await Promise.all(
      files.map((file) => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (ev) => resolve(ev.target.result);
          reader.readAsDataURL(file);
        });
      })
    );

    const newSources = urls.map((url) => ({
      id: `src-${Date.now()}-${Math.random()}`,
      image: url,
      copies: 1,
      settings: { ...DEFAULT_POLAROID_SETTINGS },
    }));

    setSourceImages((prev) => [...prev, ...newSources]);
  };

  const updateSourceCopies = (sourceId, delta) => {
    setSourceImages((prev) =>
      prev.map((s) => {
        if (s.id !== sourceId) return s;
        const current = typeof s.copies === 'number' ? s.copies : 1;
        const newCopies = Math.max(1, current + delta);
        return { ...s, copies: newCopies };
      })
    );
  };

  const setSourceCopiesDirect = (sourceId, val) => {
    setSourceImages((prev) =>
      prev.map((s) => (s.id === sourceId ? { ...s, copies: val } : s))
    );
  };

  const updateSettings = (key, value) => {
    if (!selectedSourceId) return;
    setSourceImages((prev) =>
      prev.map((s) => {
        if (s.id !== selectedSourceId) return s;
        if (key.includes('.')) {
          const [obj, prop] = key.split('.');
          return {
            ...s,
            settings: {
              ...s.settings,
              [obj]: { ...s.settings[obj], [prop]: value },
            },
          };
        }
        return { ...s, settings: { ...s.settings, [key]: value } };
      })
    );
  };

  const handleDeleteSource = () => {
    setSourceImages((prev) => prev.filter((s) => s.id !== selectedSourceId));
    setSelectedSourceId(null);
    setSelectedRenderIndex(null);
  };

  const handleDeleteConfirm = () => {
    setSourceImages((prev) =>
      prev.filter((s) => s.id !== deleteModal.sourceId)
    );
    if (selectedSourceId === deleteModal.sourceId) {
      setSelectedSourceId(null);
      setSelectedRenderIndex(null);
    }
    setDeleteModal({ open: false, sourceId: null });
  };

  const handleExport = async () => {
    if (sourceImages.length === 0)
      return alert('Agrega al menos una foto antes de exportar.');

    const baseName = prompt(
      'Ingresa el nombre base para las hojas:',
      'souvenirs'
    );
    if (!baseName) return;

    setIsExporting(true);
    try {
      const keys = Object.keys(sheetRefs.current);
      for (let i = 0; i < keys.length; i++) {
        const element = sheetRefs.current[keys[i]];
        if (element) {
          const canvas = await window.html2canvas(element, {
            scale: 2,
            backgroundColor: '#ffffff',
            useCORS: true,
            allowTaint: true,
          });
          const link = document.createElement('a');
          link.download = `${baseName}_hoja_${i + 1}.jpg`;
          link.href = canvas.toDataURL('image/jpeg', 0.9);
          link.click();
          await new Promise((res) => setTimeout(res, 500));
        }
      }
    } catch (err) {
      console.error(err);
      alert('Error al exportar');
    }
    setIsExporting(false);
  };

  const handleMouseDown = (e, sourceId, renderIndex, posMode, posOffset) => {
    if (posMode !== 'custom') return;
    setSelectedSourceId(sourceId);
    setSelectedRenderIndex(renderIndex);
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      imgX: posOffset.x,
      imgY: posOffset.y,
      sourceId,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const { x, y, imgX, imgY, sourceId } = dragStart.current;
      setSourceImages((prev) =>
        prev.map((s) => {
          if (s.id !== sourceId) return s;
          return {
            ...s,
            settings: {
              ...s.settings,
              posOffset: {
                x: imgX + (e.clientX - x),
                y: imgY + (e.clientY - y),
              },
            },
          };
        })
      );
    };

    const handleMouseUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const currentPaper = SOUV_PAPER_SIZES[paper];
  const currentPhotoW =
    photoType === 'custom' ? customW * MM_TO_PX : SOUV_PHOTO_SIZES[photoType].w;
  const currentPhotoH =
    photoType === 'custom' ? customH * MM_TO_PX : SOUV_PHOTO_SIZES[photoType].h;

  const cols = Math.max(1, Math.floor(currentPaper.w / currentPhotoW));
  const rows = Math.max(1, Math.floor(currentPaper.h / currentPhotoH));
  const itemsPerPage = cols * rows;

  const renderItems = [];
  sourceImages.forEach((src) => {
    for (let i = 0; i < src.copies; i++) {
      renderItems.push({ ...src, renderIndex: renderItems.length });
    }
  });

  const pages = [];
  if (renderItems.length === 0) {
    pages.push([]);
  } else {
    for (let i = 0; i < renderItems.length; i += itemsPerPage) {
      pages.push(renderItems.slice(i, i + itemsPerPage));
    }
  }

  const activeSource = sourceImages.find((s) => s.id === selectedSourceId);
  const activeSettings = activeSource ? activeSource.settings : null;

  const renderSVGFilters = () => (
    <svg width="0" height="0" className="absolute pointer-events-none">
      <defs>
        {sourceImages.map((src) => {
          const { cmyk, contrast, highlights, shadows, brightness } =
            src.settings;
          return (
            <filter id={`filter-souv-${src.id}`} key={src.id}>
              <feColorMatrix
                type="matrix"
                values={`${1 - cmyk.c / 100} 0 0 0 0 0 ${
                  1 - cmyk.m / 100
                } 0 0 0 0 0 ${1 - cmyk.y / 100} 0 0 0 0 0 ${
                  1 - cmyk.k / 100
                } 0`}
              />
              <feComponentTransfer>
                <feFuncR
                  type="linear"
                  slope={(contrast / 100) * (highlights / 100)}
                  intercept={shadows / 100 + (brightness - 100) / 200}
                />
                <feFuncG
                  type="linear"
                  slope={(contrast / 100) * (highlights / 100)}
                  intercept={shadows / 100 + (brightness - 100) / 200}
                />
                <feFuncB
                  type="linear"
                  slope={(contrast / 100) * (highlights / 100)}
                  intercept={shadows / 100 + (brightness - 100) / 200}
                />
              </feComponentTransfer>
            </filter>
          );
        })}
      </defs>
    </svg>
  );

  const getImgStyles = (settings, sourceId) => ({
    filter: `url(#filter-souv-${sourceId}) ${
      settings.filter === 'sepia'
        ? 'sepia(100%)'
        : settings.filter === 'bw'
        ? 'grayscale(100%)'
        : ''
    }`,
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: '100%',
    height: '100%',
    objectFit: settings.sizeMode === 'custom' ? 'contain' : settings.sizeMode, // Proporcional base
    objectPosition:
      settings.posMode !== 'custom'
        ? { center: '50% 50%', top: '50% 0%', bottom: '50% 100%' }[
            settings.posMode
          ] || 'center'
        : 'initial',
    transform: `
      translate(-50%, -50%) 
      translate(${
        settings.posMode === 'custom' ? settings.posOffset.x : 0
      }px, ${settings.posMode === 'custom' ? settings.posOffset.y : 0}px) 
      scale(${settings.sizeMode === 'custom' ? settings.customScale / 100 : 1})
      rotate(${settings.rotation}deg)
    `,
  });

  return (
    <div className="flex w-full h-full relative">
      {renderSVGFilters()}

      {deleteModal.open && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
          <div
            className={`${theme.bgSidebar} p-6 rounded-xl border ${theme.border} max-w-sm w-full text-center`}
          >
            <h3 className="text-lg font-bold mb-2">Eliminar foto</h3>
            <p className={`${theme.textMuted} text-sm mb-6`}>
              ¿Estás seguro que deseas eliminar esta foto?
              <br />
              <strong className="text-white mt-1 block">
                Se eliminarán todas las copias en todas las hojas.
              </strong>
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setDeleteModal({ open: false, sourceId: null })}
                className={`px-4 py-2 rounded-lg ${theme.inputBg} hover:bg-gray-700 transition-colors`}
              >
                Cancelar
              </button>
              <button
                onClick={handleDeleteConfirm}
                className={`px-4 py-2 rounded-lg ${theme.accentRed} ${theme.accentRedHover} transition-colors`}
              >
                Sí, eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Area */}
      <div
        className={`flex-1 flex flex-col h-full overflow-y-auto ${theme.bgCanvas}`}
      >
        <div
          className={`flex items-center justify-between px-8 py-6 sticky top-0 ${theme.bgCanvas} z-40 shadow-md border-b ${theme.border}`}
        >
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Diagramador souvenirs
            </h1>
            <p className={`${theme.textMuted} text-sm mt-1`}>
              Carga fotos y configura cuántas copias quieres de cada una en la
              misma hoja.
            </p>
          </div>
          <div className="flex gap-4">
            <label
              className={`cursor-pointer ${theme.inputBg} border ${theme.border} hover:border-[#d11919] px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2`}
            >
              <Plus className="w-4 h-4" /> Cargar fotos
              <input
                type="file"
                multiple
                className="hidden"
                accept="image/*"
                onChange={handleMultipleUpload}
              />
            </label>
            <button
              onClick={handleExport}
              disabled={sourceImages.length === 0 || isExporting}
              className={`${theme.accentRed} ${theme.accentRedHover} disabled:opacity-50 text-white px-5 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors shadow-lg`}
            >
              {isExporting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              {isExporting ? 'Exportando...' : 'Exportar hojas...'}
            </button>
          </div>
        </div>

        <div className="px-8 mt-6">
          <div
            className={`flex gap-4 items-center p-4 rounded-xl ${theme.bgSidebar} ${theme.border} border max-w-5xl`}
          >
            <div className="flex flex-col gap-1 w-1/3">
              <label
                className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted}`}
              >
                Hoja de impresión
              </label>
              <div className="relative">
                <select
                  className={`w-full appearance-none ${theme.inputBg} text-white py-2.5 pl-4 pr-10 rounded-lg text-sm focus:outline-none`}
                  value={paper}
                  onChange={(e) => setPaper(e.target.value)}
                >
                  {Object.keys(SOUV_PAPER_SIZES).map((p) => (
                    <option key={p} value={p}>
                      {SOUV_PAPER_SIZES[p].name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className={`w-4 h-4 absolute right-3 top-3 pointer-events-none ${theme.textMuted}`}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1 w-2/3">
              <label
                className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted}`}
              >
                Tamaño de foto (Para todas)
              </label>
              <div className="flex gap-2 items-center">
                <div className="relative flex-1">
                  <select
                    className={`w-full appearance-none ${theme.inputBg} text-white py-2.5 pl-4 pr-10 rounded-lg text-sm focus:outline-none`}
                    value={photoType}
                    onChange={(e) => setPhotoType(e.target.value)}
                  >
                    {Object.keys(SOUV_PHOTO_SIZES).map((t) => (
                      <option key={t} value={t}>
                        {SOUV_PHOTO_SIZES[t].name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className={`w-4 h-4 absolute right-3 top-3 pointer-events-none ${theme.textMuted}`}
                  />
                </div>

                {photoType === 'custom' && (
                  <div
                    className={`flex items-center gap-2 ${theme.inputBg} p-1.5 rounded-lg border ${theme.border}`}
                  >
                    <input
                      type="number"
                      value={customW}
                      onChange={(e) => setCustomW(Number(e.target.value))}
                      className="w-14 p-1 text-sm bg-transparent text-white text-center focus:outline-none"
                      placeholder="W"
                    />
                    <span className="text-gray-500 text-xs">x</span>
                    <input
                      type="number"
                      value={customH}
                      onChange={(e) => setCustomH(Number(e.target.value))}
                      className="w-14 p-1 text-sm bg-transparent text-white text-center focus:outline-none"
                      placeholder="H"
                    />
                    <span className="text-gray-500 text-xs mr-2">mm</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div
          className={`flex-1 p-8 flex flex-col items-center gap-12 mt-6 mx-8 mb-32 rounded-xl ${theme.bgCanvas} shadow-inner overflow-visible border ${theme.border}`}
        >
          {sourceImages.length === 0 ? (
            <div
              className={`w-full max-w-2xl border-2 border-dashed border-[#444] rounded-2xl p-16 flex flex-col items-center justify-center text-center mt-10`}
            >
              <Box className={`w-16 h-16 mb-4 ${theme.textMuted}`} />
              <h2 className="text-xl font-medium mb-2">No has subido fotos</h2>
              <p className={`${theme.textMuted} mb-6`}>
                Agrega imágenes y selecciona la cantidad de copias que
                necesitas.
              </p>
              <label
                className={`cursor-pointer ${theme.accentRed} ${theme.accentRedHover} px-6 py-3 rounded-full font-medium transition-colors`}
              >
                Seleccionar fotos
                <input
                  type="file"
                  multiple
                  className="hidden"
                  accept="image/*"
                  onChange={handleMultipleUpload}
                />
              </label>
            </div>
          ) : (
            pages.map((pageItems, index) => (
              <div
                key={index}
                ref={(el) => (sheetRefs.current[index] = el)}
                className="bg-white shadow-2xl relative transition-transform z-10"
                style={{
                  width: `${currentPaper.w}px`,
                  height: `${currentPaper.h}px`,
                  transform: 'scale(0.75)',
                  transformOrigin: 'top center',
                  marginBottom: '-25%',
                }}
              >
                <div className="flex flex-wrap content-start">
                  {pageItems.map((item) => {
                    const isClicked = selectedRenderIndex === item.renderIndex;
                    const isSameSourceGroup = selectedSourceId === item.id;

                    return (
                      <div
                        key={item.renderIndex}
                        className={`relative group cursor-pointer ${
                          isClicked ? 'z-30' : 'z-10'
                        }`}
                        style={{
                          width: `${currentPhotoW}px`,
                          height: `${currentPhotoH}px`,
                        }}
                        onClick={() => {
                          setSelectedSourceId(item.id);
                          setSelectedRenderIndex(item.renderIndex);
                        }}
                        onMouseDown={(e) =>
                          handleMouseDown(
                            e,
                            item.id,
                            item.renderIndex,
                            item.settings.posMode,
                            item.settings.posOffset
                          )
                        }
                      >
                        {/* Highlights */}
                        <div
                          className={`absolute inset-0 z-20 pointer-events-none transition-all
                           ${
                             isClicked
                               ? 'ring-[4px] ring-[#d11919] ring-inset'
                               : isSameSourceGroup
                               ? 'ring-[4px] ring-[#d11919]/40 ring-inset'
                               : 'border-r border-b border-gray-200'
                           }
                        `}
                        ></div>

                        <div
                          className={`absolute inset-0 z-10 bg-white overflow-hidden`}
                        >
                          <img
                            src={item.image}
                            style={getImgStyles(item.settings, item.id)}
                            className={
                              item.settings.posMode === 'custom'
                                ? 'cursor-move'
                                : ''
                            }
                            draggable="false"
                          />
                        </div>

                        {/* Overflow Opacity */}
                        {isClicked &&
                          (item.settings.sizeMode === 'custom' ||
                            item.settings.posMode === 'custom') && (
                            <div className="absolute inset-0 overflow-visible opacity-[0.35] pointer-events-none z-0">
                              <img
                                src={item.image}
                                style={getImgStyles(item.settings, item.id)}
                                draggable="false"
                              />
                            </div>
                          )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Editor Lateral */}
      <div
        className={`w-[340px] h-full flex-shrink-0 ${theme.bgSidebar} flex flex-col overflow-y-auto ${theme.border} border-l shadow-[-10px_0_30px_rgba(0,0,0,0.5)] z-40 relative`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <Sliders className={`w-5 h-5 ${theme.accentText}`} />
              <h2 className="text-lg font-bold tracking-tight">
                Edición de la foto
              </h2>
            </div>
            {activeSettings && (
              <button
                onClick={() =>
                  setDeleteModal({ open: true, sourceId: selectedSourceId })
                }
                className="p-2 hover:bg-[#2a2a2a] rounded-lg text-gray-400 hover:text-red-500 transition-colors"
                title="Eliminar grupo de fotos"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
          </div>

          {!activeSettings ? (
            <div className={`text-sm ${theme.textMuted} text-center mt-10`}>
              Selecciona una foto en la hoja para editar sus propiedades o
              ajustar la cantidad de copias.
            </div>
          ) : (
            <>
              {/* Copias */}
              <div className="mb-8">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-3`}
                >
                  Cantidad de copias
                </h3>
                <div className="flex items-center bg-[#222] rounded-lg border border-[#2a2a2a]">
                  <button
                    onClick={() => updateSourceCopies(activeSource.id, -1)}
                    className="flex-1 py-2 text-gray-400 hover:text-white transition-colors text-lg font-bold border-r border-[#2a2a2a]"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={activeSource.copies}
                    onChange={(e) => {
                      const val =
                        e.target.value === '' ? '' : parseInt(e.target.value);
                      setSourceCopiesDirect(activeSource.id, val);
                    }}
                    onBlur={(e) => {
                      if (
                        activeSource.copies === '' ||
                        activeSource.copies < 1 ||
                        isNaN(activeSource.copies)
                      ) {
                        setSourceCopiesDirect(activeSource.id, 1);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') e.target.blur();
                    }}
                    className="flex-1 w-12 text-center py-2 text-white font-bold bg-transparent focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    onClick={() => updateSourceCopies(activeSource.id, 1)}
                    className="flex-1 py-2 text-gray-400 hover:text-white transition-colors text-lg font-bold border-l border-[#2a2a2a]"
                  >
                    +
                  </button>
                </div>
                <p className="text-[10px] text-gray-500 mt-2 text-center">
                  Aplica a todas las copias seleccionadas.
                </p>
              </div>

              {/* Ajustes Básicos */}
              <div className="mb-8 border-t border-[#2a2a2a] pt-6">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-5`}
                >
                  Luces
                </h3>
                <div className="mb-5">
                  <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-medium">Sombras</label>
                    <span className="text-xs text-gray-400">
                      {activeSettings.shadows}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    value={activeSettings.shadows}
                    onChange={(e) =>
                      updateSettings('shadows', Number(e.target.value))
                    }
                    className="w-full accent-gray-400 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div className="mb-5">
                  <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-medium">
                      Luminosidad (Brillo)
                    </label>
                    <span className="text-xs text-gray-400">
                      {activeSettings.brightness}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={activeSettings.brightness}
                    onChange={(e) =>
                      updateSettings('brightness', Number(e.target.value))
                    }
                    className="w-full accent-white h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div className="mb-5">
                  <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-medium">Contraste</label>
                    <span className="text-xs text-gray-400">
                      {activeSettings.contrast}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={activeSettings.contrast}
                    onChange={(e) =>
                      updateSettings('contrast', Number(e.target.value))
                    }
                    className="w-full accent-gray-300 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Color CMYK */}
              <div className="mb-8 border-t border-[#2a2a2a] pt-6">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-5`}
                >
                  Color
                </h3>
                {[
                  { id: 'c', label: 'C', color: 'accent-cyan-400' },
                  { id: 'm', label: 'M', color: 'accent-pink-500' },
                  { id: 'y', label: 'Y', color: 'accent-yellow-400' },
                  { id: 'k', label: 'K', color: 'accent-gray-400' },
                ].map((canal) => (
                  <div key={canal.id} className="mb-4 flex items-center">
                    <label className="text-xs font-medium w-4">
                      {canal.label}
                    </label>
                    <input
                      type="range"
                      min="-50"
                      max="50"
                      value={activeSettings.cmyk[canal.id]}
                      onChange={(e) =>
                        updateSettings(
                          `cmyk.${canal.id}`,
                          Number(e.target.value)
                        )
                      }
                      className={`flex-1 ${canal.color} h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer mx-3`}
                    />
                  </div>
                ))}
              </div>

              {/* Filtro */}
              <div className="mb-8 border-t border-[#2a2a2a] pt-6">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-4`}
                >
                  Filtro
                </h3>
                <div className="relative">
                  <select
                    className={`w-full appearance-none ${theme.inputBg} text-white py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none border ${theme.border}`}
                    value={activeSettings.filter}
                    onChange={(e) => updateSettings('filter', e.target.value)}
                  >
                    <option value="none">Ninguno</option>
                    <option value="sepia">Cepia</option>
                    <option value="bw">Blanco y Negro</option>
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-3 top-2.5 pointer-events-none text-gray-500" />
                </div>
              </div>

              {/* Tamaño y posición */}
              <div className="border-t border-[#2a2a2a] pt-6 pb-20">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-4`}
                >
                  Tamaño y posición
                </h3>

                <div className="mb-4">
                  <label className="text-xs text-gray-400 block mb-2">
                    Tamaño (Ajuste)
                  </label>
                  <div className="relative">
                    <select
                      className={`w-full appearance-none ${theme.inputBg} text-white py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none border ${theme.border}`}
                      value={activeSettings.sizeMode}
                      onChange={(e) =>
                        updateSettings('sizeMode', e.target.value)
                      }
                    >
                      <option value="cover">Llenar (Cover)</option>
                      <option value="contain">Ajustar (Contain)</option>
                      <option value="custom">Libre (Escala)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 absolute right-3 top-2.5 pointer-events-none text-gray-500" />
                  </div>
                  {activeSettings.sizeMode === 'custom' && (
                    <div className="mt-3">
                      <div className="flex justify-between mb-1">
                        <label className="text-[10px] text-gray-400">
                          Zoom
                        </label>
                        <span className="text-[10px] text-gray-500">
                          {activeSettings.customScale}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="300"
                        value={activeSettings.customScale}
                        onChange={(e) =>
                          updateSettings('customScale', Number(e.target.value))
                        }
                        className="w-full accent-[#d11919] h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  <label className="text-xs text-gray-400 block mb-2">
                    Posición
                  </label>
                  <div className="relative">
                    <select
                      className={`w-full appearance-none ${theme.inputBg} text-white py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none border ${theme.border}`}
                      value={activeSettings.posMode}
                      onChange={(e) =>
                        updateSettings('posMode', e.target.value)
                      }
                    >
                      <option value="center">Centro</option>
                      <option value="top">Arriba</option>
                      <option value="bottom">Abajo</option>
                      <option value="custom">Manual (Arrastrar)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 absolute right-3 top-2.5 pointer-events-none text-gray-500" />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="text-xs text-gray-400 block mb-2">
                    Orientación
                  </label>
                  <button
                    onClick={() =>
                      updateSettings(
                        'rotation',
                        (activeSettings.rotation + 90) % 360
                      )
                    }
                    className={`w-full ${theme.inputBg} hover:bg-[#333] transition-colors text-white py-2 rounded-lg text-sm border ${theme.border} flex items-center justify-center gap-2`}
                  >
                    <RotateCw className="w-4 h-4 text-gray-400" />
                    Rotar 90°
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// --- FOTOCARNE APP ---
// ==========================================

function FotocarneApp() {
  const [image, setImage] = useState(null);
  const [paper, setPaper] = useState('A4');
  const [photoType, setPhotoType] = useState('arg');
  const [customW, setCustomW] = useState(40);
  const [customH, setCustomH] = useState(40);

  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [shadows, setShadows] = useState(0);
  const [highlights, setHighlights] = useState(100);
  const [cmyk, setCmyk] = useState({ c: 0, m: 0, y: 0, k: 0 });
  const [bgColor, setBgColor] = useState('#2a2a2a');

  const [sizeMode, setSizeMode] = useState('cover');
  const [customScale, setCustomScale] = useState(100);
  const [posMode, setPosMode] = useState('center');
  const [posOffset, setPosOffset] = useState({ x: 0, y: 0 });

  const [isDragging, setIsDragging] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [isRemovingBg, setIsRemovingBg] = useState(false);
  const [bgRemoved, setBgRemoved] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const dragStart = useRef({ x: 0, y: 0, imgX: 0, imgY: 0 });
  const sheetRef = useRef(null);
  const singlePhotoRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) loadFile(file);
  };
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) loadFile(file);
  };
  const loadFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setImage(e.target.result);
      setBgRemoved(false);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveBackground = () => {
    setIsRemovingBg(true);
    setTimeout(() => {
      setIsRemovingBg(false);
      setBgRemoved(true);
      alert('Fondo removido con éxito. (Simulación)');
    }, 2000);
  };

  const handleMouseDown = (e) => {
    if (posMode !== 'custom') return;
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      imgX: posOffset.x,
      imgY: posOffset.y,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      setPosOffset({
        x: dragStart.current.imgX + e.clientX - dragStart.current.x,
        y: dragStart.current.imgY + e.clientY - dragStart.current.y,
      });
    };
    const handleMouseUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const handleExport = async (type) => {
    setExportMenuOpen(false);
    const element =
      type === 'single' ? singlePhotoRef.current : sheetRef.current;
    if (!element) return;
    setIsExporting(true);
    try {
      const canvas = await window.html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: type === 'single' ? null : '#ffffff',
      });
      const link = document.createElement('a');
      link.download =
        type === 'single'
          ? 'fotocarne-individual.png'
          : 'fotocarne-plancha.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error(err);
      alert('Error al exportar.');
    }
    setIsExporting(false);
  };

  const currentPaper = FC_PAPER_SIZES[paper];
  const currentPhotoW =
    photoType === 'custom' ? customW * MM_TO_PX : FC_PHOTO_SIZES[photoType].w;
  const currentPhotoH =
    photoType === 'custom' ? customH * MM_TO_PX : FC_PHOTO_SIZES[photoType].h;

  const getImgStyles = () => {
    let styles = { filter: 'url(#lightroom-filter-fc)' };
    if (sizeMode === 'custom' || posMode === 'custom') {
      styles.position = 'absolute';
      styles.transform = `translate(-50%, -50%) translate(${
        posMode === 'custom' ? posOffset.x : 0
      }px, ${posMode === 'custom' ? posOffset.y : 0}px) scale(${
        sizeMode === 'custom' ? customScale / 100 : 1
      })`;
      styles.left = '50%';
      styles.top = '50%';
      styles.width = '100%';
      styles.height = '100%';
      styles.objectFit = sizeMode === 'custom' ? 'contain' : sizeMode;
    } else {
      styles.width = '100%';
      styles.height = '100%';
      styles.objectFit = sizeMode;
      styles.objectPosition =
        { center: '50% 50%', top: '50% 0%', bottom: '50% 100%' }[posMode] ||
        'center';
    }
    return styles;
  };

  const totalPhotos = Math.max(
    1,
    Math.floor(currentPaper.w / currentPhotoW) *
      Math.floor(currentPaper.h / currentPhotoH)
  );

  if (!image) {
    return (
      <div
        className="w-full h-full flex items-center justify-center relative"
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        <label
          className={`flex flex-col items-center justify-center w-[500px] h-[350px] ${theme.bgSidebar} ${theme.border} border-2 border-dashed border-[#444] hover:border-[#d11919] transition-colors cursor-pointer rounded-xl`}
        >
          <Upload className={`w-12 h-12 mb-4 ${theme.textMuted}`} />
          <span
            className={`text-xl text-center leading-relaxed ${theme.textMain} font-medium`}
          >
            Seleccionar archivo
            <br />
            <span className={`text-sm ${theme.textMuted} font-normal`}>
              o arrastra tu imagen aquí
            </span>
          </span>
          <input
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleFileUpload}
          />
        </label>
      </div>
    );
  }

  return (
    <div className="flex w-full h-full relative">
      <svg width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <filter id="lightroom-filter-fc">
            <feColorMatrix
              type="matrix"
              values={`${1 - cmyk.c / 100} 0 0 0 0 0 ${
                1 - cmyk.m / 100
              } 0 0 0 0 0 ${1 - cmyk.y / 100} 0 0 0 0 0 ${1 - cmyk.k / 100} 0`}
            />
            <feComponentTransfer>
              <feFuncR
                type="linear"
                slope={(contrast / 100) * (highlights / 100)}
                intercept={shadows / 100 + (brightness - 100) / 200}
              />
              <feFuncG
                type="linear"
                slope={(contrast / 100) * (highlights / 100)}
                intercept={shadows / 100 + (brightness - 100) / 200}
              />
              <feFuncB
                type="linear"
                slope={(contrast / 100) * (highlights / 100)}
                intercept={shadows / 100 + (brightness - 100) / 200}
              />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <div
        className={`flex-1 flex flex-col h-full overflow-y-auto ${theme.bgApp}`}
      >
        <div
          className={`flex items-center justify-between px-8 py-6 sticky top-0 ${theme.bgApp} z-30 shadow-md border-b ${theme.border}`}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-6">
              <h1 className="text-2xl font-bold tracking-tight">
                Crea tu Fotocarné
              </h1>
              <button
                onClick={handleRemoveBackground}
                disabled={isRemovingBg || bgRemoved}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${
                  bgRemoved
                    ? 'border-green-500 text-green-400 bg-green-500/10'
                    : 'border-[#d11919] text-[#d11919] hover:bg-[#d11919]/10'
                } transition-colors`}
              >
                {isRemovingBg ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : bgRemoved ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Scissors className="w-4 h-4" />
                )}
                {isRemovingBg
                  ? 'Procesando...'
                  : bgRemoved
                  ? 'Fondo removido'
                  : 'Quitar fondo (IA)'}
              </button>
            </div>

            <div className="relative">
              <button
                onClick={() => setExportMenuOpen(!exportMenuOpen)}
                disabled={isExporting}
                className={`${theme.accentRed} ${theme.accentRedHover} disabled:opacity-50 text-white px-5 py-2.5 rounded-full font-medium text-sm flex items-center gap-2 transition-colors shadow-lg`}
              >
                {isExporting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  'Exportar como...'
                )}{' '}
                {!isExporting && <ChevronDown className="w-4 h-4" />}
              </button>
              {exportMenuOpen && (
                <div
                  className={`absolute right-0 mt-2 w-56 ${theme.bgSidebar} rounded-lg shadow-xl border ${theme.border} overflow-hidden`}
                >
                  <button
                    onClick={() => handleExport('single')}
                    className="w-full text-left px-4 py-3 text-sm hover:bg-[#2a2a2a] transition-colors border-b border-[#2a2a2a]"
                  >
                    Fotocarné individual{' '}
                    <span className="block text-xs text-gray-500 mt-1">
                      1 solo archivo
                    </span>
                  </button>
                  <button
                    onClick={() => handleExport('sheet')}
                    className="w-full text-left px-4 py-3 text-sm hover:bg-[#2a2a2a] transition-colors"
                  >
                    Plancha completa{' '}
                    <span className="block text-xs text-gray-500 mt-1">
                      Hoja completa
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="px-8 mt-6">
          <div
            className={`flex gap-4 items-center p-4 rounded-xl ${theme.bgSidebar} ${theme.border} border max-w-5xl`}
          >
            <div className="flex flex-col gap-1 w-1/3">
              <label
                className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted}`}
              >
                Hoja de impresión
              </label>
              <div className="relative">
                <select
                  className={`w-full appearance-none ${theme.inputBg} text-white py-2.5 pl-4 pr-10 rounded-lg text-sm focus:outline-none`}
                  value={paper}
                  onChange={(e) => setPaper(e.target.value)}
                >
                  {Object.keys(FC_PAPER_SIZES).map((p) => (
                    <option key={p} value={p}>
                      {FC_PAPER_SIZES[p].name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className={`w-4 h-4 absolute right-3 top-3 pointer-events-none ${theme.textMuted}`}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1 w-2/3">
              <label
                className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted}`}
              >
                Tamaño de foto
              </label>
              <div className="flex gap-2 items-center">
                <div className="relative flex-1">
                  <select
                    className={`w-full appearance-none ${theme.inputBg} text-white py-2.5 pl-4 pr-10 rounded-lg text-sm focus:outline-none`}
                    value={photoType}
                    onChange={(e) => setPhotoType(e.target.value)}
                  >
                    {Object.keys(FC_PHOTO_SIZES).map((t) => (
                      <option key={t} value={t}>
                        {FC_PHOTO_SIZES[t].name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className={`w-4 h-4 absolute right-3 top-3 pointer-events-none ${theme.textMuted}`}
                  />
                </div>

                {photoType === 'custom' && (
                  <div
                    className={`flex items-center gap-2 ${theme.inputBg} p-1.5 rounded-lg border ${theme.border}`}
                  >
                    <input
                      type="number"
                      value={customW}
                      onChange={(e) => setCustomW(Number(e.target.value))}
                      className="w-14 p-1 text-sm bg-transparent text-white text-center focus:outline-none"
                      placeholder="W"
                    />
                    <span className="text-gray-500 text-xs">x</span>
                    <input
                      type="number"
                      value={customH}
                      onChange={(e) => setCustomH(Number(e.target.value))}
                      className="w-14 p-1 text-sm bg-transparent text-white text-center focus:outline-none"
                      placeholder="H"
                    />
                    <span className="text-gray-500 text-xs mr-2">mm</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div
          className={`p-8 flex justify-center items-start mt-6 mx-8 mb-32 rounded-xl ${theme.bgCanvas} shadow-inner overflow-visible border ${theme.border}`}
        >
          <div
            ref={sheetRef}
            className="bg-white relative shadow-2xl transition-transform"
            style={{
              width: `${currentPaper.w}px`,
              height: `${currentPaper.h}px`,
              transform: 'scale(0.75)',
              transformOrigin: 'top center',
              marginBottom: '-25%',
            }}
          >
            <div className="flex flex-wrap content-start">
              {Array.from({ length: totalPhotos }).map((_, i) => (
                <div
                  key={i}
                  ref={i === 0 ? singlePhotoRef : null}
                  className="relative overflow-visible"
                  style={{
                    width: `${currentPhotoW}px`,
                    height: `${currentPhotoH}px`,
                  }}
                  onMouseDown={handleMouseDown}
                >
                  <div
                    className={`absolute inset-0 overflow-hidden border-r border-b border-white/20 ${
                      posMode === 'custom' ? 'cursor-move' : ''
                    } z-10`}
                    style={{ backgroundColor: bgColor }}
                  >
                    <img
                      src={image}
                      style={getImgStyles()}
                      className="pointer-events-none"
                      draggable="false"
                    />
                  </div>
                  {(sizeMode === 'custom' || posMode === 'custom') && (
                    <div className="absolute inset-0 overflow-visible opacity-[0.15] pointer-events-none z-0">
                      <img
                        src={image}
                        style={getImgStyles()}
                        draggable="false"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className={`w-[340px] h-full flex-shrink-0 ${theme.bgSidebar} flex flex-col overflow-y-auto ${theme.border} border-l shadow-[-10px_0_30px_rgba(0,0,0,0.5)] z-40 relative p-6`}
      >
        <div className="flex items-center gap-2 mb-8">
          <Sliders className={`w-5 h-5 ${theme.accentText}`} />
          <h2 className="text-lg font-bold tracking-tight">Ajustes</h2>
        </div>

        <div className="mb-8">
          <h3
            className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-5`}
          >
            Revelado Básico
          </h3>
          <div className="mb-5">
            <div className="flex justify-between mb-1.5">
              <label className="text-xs font-medium">Exposición</label>
              <span className="text-xs text-gray-400">{brightness}</span>
            </div>
            <input
              type="range"
              min="50"
              max="150"
              value={brightness}
              onChange={(e) => setBrightness(e.target.value)}
              className="w-full accent-[#d11919] h-1"
            />
          </div>
          <div className="mb-5">
            <div className="flex justify-between mb-1.5">
              <label className="text-xs font-medium">Contraste</label>
              <span className="text-xs text-gray-400">{contrast}</span>
            </div>
            <input
              type="range"
              min="50"
              max="150"
              value={contrast}
              onChange={(e) => setContrast(e.target.value)}
              className="w-full accent-[#d11919] h-1"
            />
          </div>
          <div className="mb-5">
            <div className="flex justify-between mb-1.5">
              <label className="text-xs font-medium">Altas Luces</label>
              <span className="text-xs text-gray-400">{highlights}</span>
            </div>
            <input
              type="range"
              min="50"
              max="150"
              value={highlights}
              onChange={(e) => setHighlights(e.target.value)}
              className="w-full accent-white h-1"
            />
          </div>
          <div className="mb-5">
            <div className="flex justify-between mb-1.5">
              <label className="text-xs font-medium">Sombras / Negros</label>
              <span className="text-xs text-gray-400">{shadows}</span>
            </div>
            <input
              type="range"
              min="-50"
              max="50"
              value={shadows}
              onChange={(e) => setShadows(e.target.value)}
              className="w-full accent-gray-400 h-1"
            />
          </div>
        </div>

        <div className="mb-8 border-t border-[#2a2a2a] pt-6">
          <h3
            className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-5`}
          >
            Mezcla de Colores CMYK
          </h3>
          {[
            { id: 'c', l: 'Cyan', c: 'accent-cyan-400' },
            { id: 'm', l: 'Magenta', c: 'accent-pink-500' },
            { id: 'y', l: 'Yellow', c: 'accent-yellow-400' },
            { id: 'k', l: 'Key (Black)', c: 'accent-gray-400' },
          ].map((canal) => (
            <div key={canal.id} className="mb-4 flex items-center">
              <label className="text-xs font-medium w-16">{canal.l}</label>
              <input
                type="range"
                min="-50"
                max="50"
                value={cmyk[canal.id]}
                onChange={(e) =>
                  setCmyk({ ...cmyk, [canal.id]: e.target.value })
                }
                className={`flex-1 ${canal.c} h-1 bg-gray-700 rounded-lg appearance-none mx-3`}
              />
              <span className="text-[10px] text-gray-500 w-6 text-right">
                {cmyk[canal.id]}
              </span>
            </div>
          ))}
        </div>

        <div className="mb-8 border-t border-[#2a2a2a] pt-6">
          <h3
            className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-4`}
          >
            Fondo de Estudio
          </h3>
          <div className="flex gap-2 items-center">
            <button
              onClick={() => setBgColor('#ffffff')}
              className={`w-8 h-8 rounded-full bg-white border-2 ${
                bgColor === '#ffffff'
                  ? 'border-[#d11919]'
                  : 'border-transparent'
              }`}
              title="Blanco"
            />
            <button
              onClick={() => setBgColor('#e5e7eb')}
              className={`w-8 h-8 rounded-full bg-gray-200 border-2 ${
                bgColor === '#e5e7eb'
                  ? 'border-[#d11919]'
                  : 'border-transparent'
              }`}
              title="Gris Claro"
            />
            <button
              onClick={() => setBgColor('#93c5fd')}
              className={`w-8 h-8 rounded-full bg-blue-300 border-2 ${
                bgColor === '#93c5fd'
                  ? 'border-[#d11919]'
                  : 'border-transparent'
              }`}
              title="Celeste"
            />
            <div
              className={`flex items-center gap-2 ${theme.inputBg} px-3 py-1.5 rounded-full flex-1 relative border ${theme.border}`}
            >
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-5 h-5 absolute opacity-0 cursor-pointer"
              />
              <div
                className="w-4 h-4 rounded-full border border-gray-500"
                style={{ backgroundColor: bgColor }}
              ></div>
              <span className="text-xs text-gray-300">Custom</span>
            </div>
          </div>
        </div>

        <div className="border-t border-[#2a2a2a] pt-6 pb-20">
          <h3
            className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-4`}
          >
            Encuadre
          </h3>
          <div className="mb-4">
            <label className="text-xs text-gray-400 block mb-2">Ajuste</label>
            <div className="relative">
              <select
                className={`w-full appearance-none ${theme.inputBg} py-2 pl-3 pr-8 rounded text-sm border ${theme.border}`}
                value={sizeMode}
                onChange={(e) => setSizeMode(e.target.value)}
              >
                <option value="cover">Llenar (Cover)</option>
                <option value="contain">Ajustar (Contain)</option>
                <option value="custom">Libre (Escala)</option>
              </select>
              <ChevronDown className="w-4 h-4 absolute right-3 top-2.5 pointer-events-none text-gray-500" />
            </div>
            {sizeMode === 'custom' && (
              <div className="mt-3">
                <div className="flex justify-between mb-1">
                  <label className="text-[10px] text-gray-400">Zoom</label>
                  <span className="text-[10px] text-gray-500">
                    {customScale}%
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="300"
                  value={customScale}
                  onChange={(e) => setCustomScale(e.target.value)}
                  className="w-full accent-[#d11919] h-1"
                />
              </div>
            )}
          </div>
          <div className="mb-4">
            <label className="text-xs text-gray-400 block mb-2">Posición</label>
            <div className="relative">
              <select
                className={`w-full appearance-none ${theme.inputBg} py-2 pl-3 pr-8 rounded text-sm border ${theme.border}`}
                value={posMode}
                onChange={(e) => setPosMode(e.target.value)}
              >
                <option value="center">Centro</option>
                <option value="custom">Manual (Arrastrar)</option>
              </select>
              <ChevronDown className="w-4 h-4 absolute right-3 top-2.5 pointer-events-none text-gray-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// --- POLAROIDS APP ---
// ==========================================

function PolaroidsApp() {
  const [pages, setPages] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedSheet, setSelectedSheet] = useState(null);

  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, imgX: 0, imgY: 0 });
  const pageRefs = useRef({});

  const [deleteModal, setDeleteModal] = useState({
    open: false,
    pageId: null,
    slotId: null,
  });
  const [deleteSheetModal, setDeleteSheetModal] = useState({
    open: false,
    pageId: null,
  });
  const [isExporting, setIsExporting] = useState(false);

  const handleMultipleUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    const urls = await Promise.all(
      files.map((file) => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (ev) => resolve(ev.target.result);
          reader.readAsDataURL(file);
        });
      })
    );
    addPhotosToPages(urls);
  };

  const addPhotosToPages = (urls) => {
    let newPages = [...pages];
    let currentUrls = [...urls];

    newPages = newPages.map((page) => {
      const newSlots = page.slots.map((slot) => {
        if (!slot.image && currentUrls.length > 0) {
          return {
            ...slot,
            image: currentUrls.shift(),
            settings: { ...DEFAULT_POLAROID_SETTINGS },
          };
        }
        return slot;
      });
      return { ...page, slots: newSlots };
    });

    while (currentUrls.length > 0) {
      const pageId = `page-${Date.now()}-${Math.random()}`;
      const img1 = currentUrls.shift();
      const img2 = currentUrls.shift() || null;

      newPages.push({
        id: pageId,
        paperSize: '10x15',
        slots: [
          {
            id: `slot-${pageId}-1`,
            image: img1,
            settings: { ...DEFAULT_POLAROID_SETTINGS },
          },
          {
            id: `slot-${pageId}-2`,
            image: img2,
            settings: { ...DEFAULT_POLAROID_SETTINGS },
          },
        ],
      });
    }
    setPages(newPages);
  };

  const handleSingleUpload = (e, pageId, slotId) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      updateSlot(pageId, slotId, {
        image: ev.target.result,
        settings: { ...DEFAULT_POLAROID_SETTINGS },
      });
    };
    reader.readAsDataURL(file);
  };

  const updateSlot = (pageId, slotId, updates) => {
    setPages((prev) =>
      prev.map((p) => {
        if (p.id !== pageId) return p;
        return {
          ...p,
          slots: p.slots.map((s) =>
            s.id === slotId ? { ...s, ...updates } : s
          ),
        };
      })
    );
  };

  const updateSettings = (key, value) => {
    if (!selectedSlot) return;
    setPages((prev) =>
      prev.map((p) => {
        if (p.id !== selectedSlot.pageId) return p;
        return {
          ...p,
          slots: p.slots.map((s) => {
            if (s.id !== selectedSlot.slotId) return s;
            if (key.includes('.')) {
              const [obj, prop] = key.split('.');
              return {
                ...s,
                settings: {
                  ...s.settings,
                  [obj]: { ...s.settings[obj], [prop]: value },
                },
              };
            }
            return { ...s, settings: { ...s.settings, [key]: value } };
          }),
        };
      })
    );
  };

  const handleDeleteConfirm = () => {
    updateSlot(deleteModal.pageId, deleteModal.slotId, {
      image: null,
      settings: { ...DEFAULT_POLAROID_SETTINGS },
    });
    setDeleteModal({ open: false, pageId: null, slotId: null });
    if (selectedSlot?.slotId === deleteModal.slotId) setSelectedSlot(null);
  };

  const handleDeleteSheetConfirm = () => {
    setPages((prev) => prev.filter((p) => p.id !== deleteSheetModal.pageId));
    setDeleteSheetModal({ open: false, pageId: null });
    if (selectedSheet === deleteSheetModal.pageId) setSelectedSheet(null);
    if (selectedSlot?.pageId === deleteSheetModal.pageId) setSelectedSlot(null);
  };

  const handleExport = async () => {
    if (pages.length === 0) return;
    const baseName = prompt(
      'Ingresa el nombre base para los archivos:',
      'polaroids'
    );
    if (!baseName) return;

    setIsExporting(true);
    try {
      for (let i = 0; i < pages.length; i++) {
        const page = pages[i];
        const element = pageRefs.current[page.id];
        if (element) {
          const canvas = await window.html2canvas(element, {
            scale: 2,
            backgroundColor: '#ffffff',
            useCORS: true,
            allowTaint: true,
          });
          const link = document.createElement('a');
          link.download = `${baseName}_hoja_${i + 1}.jpg`;
          link.href = canvas.toDataURL('image/jpeg', 0.9);
          link.click();
          await new Promise((res) => setTimeout(res, 500));
        }
      }
    } catch (err) {
      console.error(err);
      alert('Error al exportar');
    }
    setIsExporting(false);
  };

  const handleMouseDown = (e, pageId, slotId, posMode, posOffset) => {
    if (posMode !== 'custom') return;
    setSelectedSlot({ pageId, slotId });
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      imgX: posOffset.x,
      imgY: posOffset.y,
      pageId,
      slotId,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const { x, y, imgX, imgY, pageId, slotId } = dragStart.current;
      setPages((prev) =>
        prev.map((p) => {
          if (p.id !== pageId) return p;
          return {
            ...p,
            slots: p.slots.map((s) => {
              if (s.id !== slotId) return s;
              return {
                ...s,
                settings: {
                  ...s.settings,
                  posOffset: {
                    x: imgX + (e.clientX - x),
                    y: imgY + (e.clientY - y),
                  },
                },
              };
            }),
          };
        })
      );
    };

    const handleMouseUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  let activeSettings = null;
  if (selectedSlot) {
    const p = pages.find((p) => p.id === selectedSlot.pageId);
    const s = p?.slots.find((s) => s.id === selectedSlot.slotId);
    if (s && s.image) activeSettings = s.settings;
  }

  const renderSVGFilters = () => (
    <svg width="0" height="0" className="absolute pointer-events-none">
      <defs>
        {pages.map((page) =>
          page.slots.map((slot) => {
            if (!slot.image) return null;
            const { cmyk, contrast, highlights, shadows, brightness } =
              slot.settings;
            return (
              <filter id={`filter-${slot.id}`} key={slot.id}>
                <feColorMatrix
                  type="matrix"
                  values={`${1 - cmyk.c / 100} 0 0 0 0 0 ${
                    1 - cmyk.m / 100
                  } 0 0 0 0 0 ${1 - cmyk.y / 100} 0 0 0 0 0 ${
                    1 - cmyk.k / 100
                  } 0`}
                />
                <feComponentTransfer>
                  <feFuncR
                    type="linear"
                    slope={(contrast / 100) * (highlights / 100)}
                    intercept={shadows / 100 + (brightness - 100) / 200}
                  />
                  <feFuncG
                    type="linear"
                    slope={(contrast / 100) * (highlights / 100)}
                    intercept={shadows / 100 + (brightness - 100) / 200}
                  />
                  <feFuncB
                    type="linear"
                    slope={(contrast / 100) * (highlights / 100)}
                    intercept={shadows / 100 + (brightness - 100) / 200}
                  />
                </feComponentTransfer>
              </filter>
            );
          })
        )}
      </defs>
    </svg>
  );

  const getPolaroidImgStyles = (settings, slotId) => ({
    filter: `url(#filter-${slotId}) ${
      settings.filter === 'sepia'
        ? 'sepia(100%)'
        : settings.filter === 'bw'
        ? 'grayscale(100%)'
        : ''
    }`,
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: '100%',
    height: '100%',
    objectFit: settings.sizeMode === 'custom' ? 'contain' : settings.sizeMode,
    objectPosition:
      settings.posMode !== 'custom'
        ? { center: '50% 50%', top: '50% 0%', bottom: '50% 100%' }[
            settings.posMode
          ] || 'center'
        : 'initial',
    transform: `
      translate(-50%, -50%) 
      translate(${
        settings.posMode === 'custom' ? settings.posOffset.x : 0
      }px, ${settings.posMode === 'custom' ? settings.posOffset.y : 0}px) 
      scale(${settings.sizeMode === 'custom' ? settings.customScale / 100 : 1})
      rotate(${settings.rotation}deg)
    `,
  });

  return (
    <div className="flex w-full h-full relative">
      {renderSVGFilters()}

      {deleteModal.open && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
          <div
            className={`${theme.bgSidebar} p-6 rounded-xl border ${theme.border} max-w-sm w-full text-center`}
          >
            <h3 className="text-lg font-bold mb-2">Eliminar foto</h3>
            <p className={`${theme.textMuted} text-sm mb-6`}>
              ¿Estás seguro que deseas eliminar esta foto de la polaroid?
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() =>
                  setDeleteModal({ open: false, pageId: null, slotId: null })
                }
                className={`px-4 py-2 rounded-lg ${theme.inputBg} hover:bg-gray-700 transition-colors`}
              >
                Cancelar
              </button>
              <button
                onClick={handleDeleteConfirm}
                className={`px-4 py-2 rounded-lg ${theme.accentRed} ${theme.accentRedHover} transition-colors`}
              >
                Sí, eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteSheetModal.open && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
          <div
            className={`${theme.bgSidebar} p-6 rounded-xl border ${theme.border} max-w-sm w-full text-center`}
          >
            <h3 className="text-lg font-bold mb-2">Eliminar hoja completa</h3>
            <p className={`${theme.textMuted} text-sm mb-6`}>
              ¿Estás seguro que deseas eliminar esta hoja y todas sus fotos?
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() =>
                  setDeleteSheetModal({ open: false, pageId: null })
                }
                className={`px-4 py-2 rounded-lg ${theme.inputBg} hover:bg-gray-700 transition-colors`}
              >
                Cancelar
              </button>
              <button
                onClick={handleDeleteSheetConfirm}
                className={`px-4 py-2 rounded-lg ${theme.accentRed} ${theme.accentRedHover} transition-colors`}
              >
                Sí, eliminar hoja
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Canvas Area */}
      <div
        className={`flex-1 flex flex-col h-full overflow-y-auto ${theme.bgCanvas}`}
      >
        <div
          className={`flex items-center justify-between px-8 py-6 sticky top-0 ${theme.bgCanvas} z-30 shadow-md border-b ${theme.border}`}
        >
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Polaroids</h1>
            <p className={`${theme.textMuted} text-sm mt-1`}>
              Arma tus hojas con polaroids rígidas.
            </p>
          </div>
          <div className="flex gap-4">
            <label
              className={`cursor-pointer ${theme.inputBg} border ${theme.border} hover:border-[#d11919] px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2`}
            >
              <Plus className="w-4 h-4" /> Cargar fotos
              <input
                type="file"
                multiple
                className="hidden"
                accept="image/*"
                onChange={handleMultipleUpload}
              />
            </label>
            <button
              onClick={handleExport}
              disabled={pages.length === 0 || isExporting}
              className={`${theme.accentRed} ${theme.accentRedHover} disabled:opacity-50 text-white px-5 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors shadow-lg`}
            >
              {isExporting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              {isExporting ? 'Exportando...' : 'Exportar hojas...'}
            </button>
          </div>
        </div>

        <div className="p-8 flex flex-col items-center gap-16 pb-32">
          {pages.length === 0 ? (
            <div
              className={`w-full max-w-2xl border-2 border-dashed border-[#444] rounded-2xl p-16 flex flex-col items-center justify-center text-center mt-10`}
            >
              <Box className={`w-16 h-16 mb-4 ${theme.textMuted}`} />
              <h2 className="text-xl font-medium mb-2">No hay hojas creadas</h2>
              <p className={`${theme.textMuted} mb-6`}>
                Sube tus fotos para empezar a armar las polaroids.
              </p>
              <label
                className={`cursor-pointer ${theme.accentRed} ${theme.accentRedHover} px-6 py-3 rounded-full font-medium transition-colors`}
              >
                Seleccionar fotos
                <input
                  type="file"
                  multiple
                  className="hidden"
                  accept="image/*"
                  onChange={handleMultipleUpload}
                />
              </label>
            </div>
          ) : (
            pages.map((page) => (
              <div
                key={page.id}
                className="flex flex-col items-center gap-2 w-full max-w-4xl relative"
              >
                <div
                  className="relative transition-all"
                  style={{
                    transform: 'scale(0.8)',
                    transformOrigin: 'top center',
                    marginBottom: '-10%',
                  }}
                >
                  {selectedSheet === page.id && (
                    <button
                      onClick={() =>
                        setDeleteSheetModal({ open: true, pageId: page.id })
                      }
                      className="absolute -right-8 -top-8 p-3 bg-[#d11919] hover:bg-[#b01515] text-white rounded-full shadow-lg transition-transform hover:scale-110 z-40"
                      title="Eliminar hoja completa"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}

                  <div
                    ref={(el) => (pageRefs.current[page.id] = el)}
                    onClick={() => setSelectedSheet(page.id)}
                    className={`bg-white relative flex items-center justify-around overflow-visible transition-all cursor-pointer ${
                      selectedSheet === page.id
                        ? 'ring-4 ring-gray-500 ring-offset-4 ring-offset-[#1f1f1f] shadow-2xl'
                        : 'shadow-xl'
                    }`}
                    style={{
                      width: `${POLAROID_PAPER_SIZES[page.paperSize].w}px`,
                      height: `${POLAROID_PAPER_SIZES[page.paperSize].h}px`,
                      padding: '10px',
                    }}
                  >
                    {page.slots.map((slot) => {
                      const isSelected = selectedSlot?.slotId === slot.id;
                      const specs =
                        POLAROID_CARD_SPECS[slot.settings.polaroidSize];

                      return (
                        <div
                          key={slot.id}
                          className="flex flex-col items-center relative group h-full justify-center"
                        >
                          <div
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedSheet(page.id);
                              if (slot.image)
                                setSelectedSlot({
                                  pageId: page.id,
                                  slotId: slot.id,
                                });
                            }}
                            className={`bg-white flex flex-col items-center relative transition-shadow cursor-pointer z-10
                              ${
                                isSelected
                                  ? 'ring-4 ring-[#d11919] ring-offset-2'
                                  : 'border border-black'
                              }
                            `}
                            style={{
                              width: `${specs.outerW * MM_TO_PX}px`,
                              height: `${specs.outerH * MM_TO_PX}px`,
                              paddingTop: `${5 * MM_TO_PX}px`,
                            }}
                          >
                            <div
                              className={`relative flex items-center justify-center border transition-colors ${
                                isSelected
                                  ? 'border-gray-400 bg-[#e0e0e0] overflow-visible'
                                  : 'border-gray-200 bg-white overflow-hidden'
                              }`}
                              style={{
                                width: `${specs.innerW * MM_TO_PX}px`,
                                height: `${specs.innerH * MM_TO_PX}px`,
                              }}
                              onMouseDown={(e) => {
                                if (slot.image) {
                                  e.stopPropagation();
                                  handleMouseDown(
                                    e,
                                    page.id,
                                    slot.id,
                                    slot.settings.posMode,
                                    slot.settings.posOffset
                                  );
                                }
                              }}
                            >
                              {slot.image ? (
                                <>
                                  <div className="absolute inset-0 overflow-hidden z-10 bg-white">
                                    <img
                                      src={slot.image}
                                      alt="Polaroid Inner"
                                      className={`${
                                        slot.settings.posMode === 'custom'
                                          ? 'cursor-move'
                                          : ''
                                      }`}
                                      draggable="false"
                                      style={getPolaroidImgStyles(
                                        slot.settings,
                                        slot.id
                                      )}
                                    />
                                  </div>

                                  {isSelected &&
                                    (slot.settings.sizeMode === 'custom' ||
                                      slot.settings.posMode === 'custom') && (
                                      <div className="absolute inset-0 overflow-visible opacity-[0.35] pointer-events-none z-0">
                                        <img
                                          src={slot.image}
                                          alt=""
                                          draggable="false"
                                          style={getPolaroidImgStyles(
                                            slot.settings,
                                            slot.id
                                          )}
                                        />
                                      </div>
                                    )}
                                </>
                              ) : (
                                <label className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors z-20">
                                  <Plus className="w-8 h-8 text-gray-400" />
                                  <input
                                    type="file"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={(e) =>
                                      handleSingleUpload(e, page.id, slot.id)
                                    }
                                  />
                                </label>
                              )}
                            </div>
                          </div>

                          <div
                            data-html2canvas-ignore="true"
                            className="absolute -bottom-10 w-full flex justify-center scale-110 z-20"
                          >
                            <div className="relative shadow-md">
                              <select
                                className="appearance-none bg-[#e0e0e0] hover:bg-[#d0d0d0] transition-colors text-black text-[10px] font-bold uppercase py-1.5 pl-3 pr-7 rounded-sm focus:outline-none cursor-pointer border border-gray-400"
                                value={slot.settings.polaroidSize}
                                onChange={(e) =>
                                  updateSlot(page.id, slot.id, {
                                    settings: {
                                      ...slot.settings,
                                      polaroidSize: e.target.value,
                                    },
                                  })
                                }
                              >
                                <option value="chica">Chica (1:1)</option>
                                <option value="grande">Grande</option>
                              </select>
                              <ChevronDown className="w-3 h-3 absolute right-2 top-1.5 pointer-events-none text-black" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-8 bg-[#cfcfcf] text-black text-sm px-4 py-2 rounded flex items-center gap-2">
                  <span>Tamaño hoja</span>
                  <select
                    className="bg-transparent font-bold focus:outline-none cursor-pointer"
                    value={page.paperSize}
                    onChange={(e) =>
                      setPages((prev) =>
                        prev.map((p) =>
                          p.id === page.id
                            ? { ...p, paperSize: e.target.value }
                            : p
                        )
                      )
                    }
                  >
                    <option value="10x15">10x15 cm</option>
                    <option value="13x18">13x18 cm</option>
                  </select>
                </div>
              </div>
            ))
          )}

          {pages.length > 0 && (
            <div className="flex flex-col items-center gap-2 w-full max-w-4xl mt-8">
              <label
                className={`cursor-pointer bg-transparent border-2 border-dashed border-[#555] hover:border-[#d11919] transition-colors flex flex-col items-center justify-center text-gray-500 hover:text-[#d11919]`}
                style={{
                  width: `${
                    POLAROID_PAPER_SIZES[pages[pages.length - 1].paperSize].w
                  }px`,
                  height: `${
                    POLAROID_PAPER_SIZES[pages[pages.length - 1].paperSize].h
                  }px`,
                  transform: 'scale(0.8)',
                  transformOrigin: 'top center',
                  marginBottom: '-10%',
                }}
              >
                <Plus className="w-12 h-12 mb-4" />
                <span className="text-xl font-medium">
                  Crear una nueva hoja
                </span>
                <input
                  type="file"
                  multiple
                  className="hidden"
                  accept="image/*"
                  onChange={handleMultipleUpload}
                />
              </label>
            </div>
          )}
        </div>
      </div>

      <div
        className={`w-[340px] h-full flex-shrink-0 ${theme.bgSidebar} flex flex-col overflow-y-auto ${theme.border} border-l shadow-[-10px_0_30px_rgba(0,0,0,0.5)] z-40 relative`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <Sliders className={`w-5 h-5 ${theme.accentText}`} />
              <h2 className="text-lg font-bold tracking-tight">Edición</h2>
            </div>
            {activeSettings && (
              <button
                onClick={() => setDeleteModal({ open: true, ...selectedSlot })}
                className="p-2 hover:bg-[#2a2a2a] rounded-lg text-gray-400 hover:text-red-500 transition-colors"
                title="Eliminar foto de esta polaroid"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
          </div>

          {!activeSettings ? (
            <div className={`text-sm ${theme.textMuted} text-center mt-10`}>
              Selecciona una foto en la grilla para editar sus propiedades.
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-5`}
                >
                  Luces
                </h3>
                <div className="mb-5">
                  <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-medium">Sombras</label>
                    <span className="text-xs text-gray-400">
                      {activeSettings.shadows}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    value={activeSettings.shadows}
                    onChange={(e) =>
                      updateSettings('shadows', Number(e.target.value))
                    }
                    className="w-full accent-gray-400 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div className="mb-5">
                  <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-medium">
                      Luminosidad (Brillo)
                    </label>
                    <span className="text-xs text-gray-400">
                      {activeSettings.brightness}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={activeSettings.brightness}
                    onChange={(e) =>
                      updateSettings('brightness', Number(e.target.value))
                    }
                    className="w-full accent-white h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div className="mb-5">
                  <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-medium">Contraste</label>
                    <span className="text-xs text-gray-400">
                      {activeSettings.contrast}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={activeSettings.contrast}
                    onChange={(e) =>
                      updateSettings('contrast', Number(e.target.value))
                    }
                    className="w-full accent-gray-300 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              <div className="mb-8 border-t border-[#2a2a2a] pt-6">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-5`}
                >
                  Color
                </h3>
                {[
                  { id: 'c', label: 'C', color: 'accent-cyan-400' },
                  { id: 'm', label: 'M', color: 'accent-pink-500' },
                  { id: 'y', label: 'Y', color: 'accent-yellow-400' },
                  { id: 'k', label: 'K', color: 'accent-gray-400' },
                ].map((canal) => (
                  <div key={canal.id} className="mb-4 flex items-center">
                    <label className="text-xs font-medium w-4">
                      {canal.label}
                    </label>
                    <input
                      type="range"
                      min="-50"
                      max="50"
                      value={activeSettings.cmyk[canal.id]}
                      onChange={(e) =>
                        updateSettings(
                          `cmyk.${canal.id}`,
                          Number(e.target.value)
                        )
                      }
                      className={`flex-1 ${canal.color} h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer mx-3`}
                    />
                  </div>
                ))}
              </div>

              <div className="mb-8 border-t border-[#2a2a2a] pt-6">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-4`}
                >
                  Filtro
                </h3>
                <div className="relative">
                  <select
                    className={`w-full appearance-none ${theme.inputBg} text-white py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none border ${theme.border}`}
                    value={activeSettings.filter}
                    onChange={(e) => updateSettings('filter', e.target.value)}
                  >
                    <option value="none">Ninguno</option>
                    <option value="sepia">Cepia</option>
                    <option value="bw">Blanco y Negro</option>
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-3 top-2.5 pointer-events-none text-gray-500" />
                </div>
              </div>

              <div className="border-t border-[#2a2a2a] pt-6 pb-20">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-4`}
                >
                  Tamaño y posición
                </h3>

                <div className="mb-4">
                  <label className="text-xs text-gray-400 block mb-2">
                    Tamaño (Ajuste)
                  </label>
                  <div className="relative">
                    <select
                      className={`w-full appearance-none ${theme.inputBg} text-white py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none border ${theme.border}`}
                      value={activeSettings.sizeMode}
                      onChange={(e) =>
                        updateSettings('sizeMode', e.target.value)
                      }
                    >
                      <option value="cover">Llenar (Cover)</option>
                      <option value="contain">Ajustar (Contain)</option>
                      <option value="custom">Libre (Escala)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 absolute right-3 top-2.5 pointer-events-none text-gray-500" />
                  </div>
                  {activeSettings.sizeMode === 'custom' && (
                    <div className="mt-3">
                      <div className="flex justify-between mb-1">
                        <label className="text-[10px] text-gray-400">
                          Zoom
                        </label>
                        <span className="text-[10px] text-gray-500">
                          {activeSettings.customScale}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="300"
                        value={activeSettings.customScale}
                        onChange={(e) =>
                          updateSettings('customScale', Number(e.target.value))
                        }
                        className="w-full accent-[#d11919] h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  <label className="text-xs text-gray-400 block mb-2">
                    Posición
                  </label>
                  <div className="relative">
                    <select
                      className={`w-full appearance-none ${theme.inputBg} text-white py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none border ${theme.border}`}
                      value={activeSettings.posMode}
                      onChange={(e) =>
                        updateSettings('posMode', e.target.value)
                      }
                    >
                      <option value="center">Centro</option>
                      <option value="top">Arriba</option>
                      <option value="bottom">Abajo</option>
                      <option value="custom">Manual (Arrastrar)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 absolute right-3 top-2.5 pointer-events-none text-gray-500" />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="text-xs text-gray-400 block mb-2">
                    Orientación
                  </label>
                  <button
                    onClick={() =>
                      updateSettings(
                        'rotation',
                        (activeSettings.rotation + 90) % 360
                      )
                    }
                    className={`w-full ${theme.inputBg} hover:bg-[#333] transition-colors text-white py-2 rounded-lg text-sm border ${theme.border} flex items-center justify-center gap-2`}
                  >
                    <RotateCw className="w-4 h-4 text-gray-400" />
                    Rotar 90°
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// --- FOTO CABINA APP ---
// ==========================================

function FotoCabinaApp() {
  const [slots, setSlots] = useState(() =>
    Array.from({ length: 10 }).map((_, i) => ({
      id: `cabina-${i}`,
      image: null,
      settings: { ...DEFAULT_POLAROID_SETTINGS },
    }))
  );

  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, imgX: 0, imgY: 0 });
  const sheetRef = useRef(null);

  const [deleteModal, setDeleteModal] = useState({ open: false, slotId: null });
  const [isExporting, setIsExporting] = useState(false);

  const handleMultipleUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    const urls = await Promise.all(
      files.map((file) => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (ev) => resolve(ev.target.result);
          reader.readAsDataURL(file);
        });
      })
    );

    setSlots((prev) => {
      const next = [...prev];
      let urlIdx = 0;
      for (let i = 0; i < next.length && urlIdx < urls.length; i++) {
        if (!next[i].image) {
          next[i] = {
            ...next[i],
            image: urls[urlIdx++],
            settings: { ...DEFAULT_POLAROID_SETTINGS },
          };
        }
      }
      return next;
    });
  };

  const handleSingleUpload = (e, slotId) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      updateSlot(slotId, {
        image: ev.target.result,
        settings: { ...DEFAULT_POLAROID_SETTINGS },
      });
    };
    reader.readAsDataURL(file);
  };

  const updateSlot = (slotId, updates) => {
    setSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, ...updates } : s))
    );
  };

  const updateSettings = (key, value) => {
    if (!selectedSlotId) return;
    setSlots((prev) =>
      prev.map((s) => {
        if (s.id !== selectedSlotId) return s;
        if (key.includes('.')) {
          const [obj, prop] = key.split('.');
          return {
            ...s,
            settings: {
              ...s.settings,
              [obj]: { ...s.settings[obj], [prop]: value },
            },
          };
        }
        return { ...s, settings: { ...s.settings, [key]: value } };
      })
    );
  };

  const handleDeleteConfirm = () => {
    updateSlot(deleteModal.slotId, {
      image: null,
      settings: { ...DEFAULT_POLAROID_SETTINGS },
    });
    if (selectedSlotId === deleteModal.slotId) setSelectedSlotId(null);
    setDeleteModal({ open: false, slotId: null });
  };

  const handleExport = async () => {
    const hasImages = slots.some((s) => s.image !== null);
    if (!hasImages) return alert('Agrega al menos una foto antes de exportar.');

    const baseName = prompt('Ingresa el nombre para el archivo:', 'fotocabina');
    if (!baseName) return;

    setIsExporting(true);
    try {
      if (sheetRef.current) {
        const canvas = await window.html2canvas(sheetRef.current, {
          scale: 2,
          backgroundColor: '#ffffff',
          useCORS: true,
          allowTaint: true,
        });
        const link = document.createElement('a');
        link.download = `${baseName}.jpg`;
        link.href = canvas.toDataURL('image/jpeg', 0.9);
        link.click();
      }
    } catch (err) {
      console.error(err);
      alert('Error al exportar');
    }
    setIsExporting(false);
  };

  const handleMouseDown = (e, slotId, posMode, posOffset) => {
    if (posMode !== 'custom') return;
    setSelectedSlotId(slotId);
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      imgX: posOffset.x,
      imgY: posOffset.y,
      slotId,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const { x, y, imgX, imgY, slotId } = dragStart.current;
      setSlots((prev) =>
        prev.map((s) => {
          if (s.id !== slotId) return s;
          return {
            ...s,
            settings: {
              ...s.settings,
              posOffset: {
                x: imgX + (e.clientX - x),
                y: imgY + (e.clientY - y),
              },
            },
          };
        })
      );
    };

    const handleMouseUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const activeSlot = slots.find((s) => s.id === selectedSlotId);
  const activeSettings =
    activeSlot && activeSlot.image ? activeSlot.settings : null;

  const renderSVGFilters = () => (
    <svg width="0" height="0" className="absolute pointer-events-none">
      <defs>
        {slots.map((slot) => {
          if (!slot.image) return null;
          const { cmyk, contrast, highlights, shadows, brightness } =
            slot.settings;
          return (
            <filter id={`filter-${slot.id}`} key={slot.id}>
              <feColorMatrix
                type="matrix"
                values={`${1 - cmyk.c / 100} 0 0 0 0 0 ${
                  1 - cmyk.m / 100
                } 0 0 0 0 0 ${1 - cmyk.y / 100} 0 0 0 0 0 ${
                  1 - cmyk.k / 100
                } 0`}
              />
              <feComponentTransfer>
                <feFuncR
                  type="linear"
                  slope={(contrast / 100) * (highlights / 100)}
                  intercept={shadows / 100 + (brightness - 100) / 200}
                />
                <feFuncG
                  type="linear"
                  slope={(contrast / 100) * (highlights / 100)}
                  intercept={shadows / 100 + (brightness - 100) / 200}
                />
                <feFuncB
                  type="linear"
                  slope={(contrast / 100) * (highlights / 100)}
                  intercept={shadows / 100 + (brightness - 100) / 200}
                />
              </feComponentTransfer>
            </filter>
          );
        })}
      </defs>
    </svg>
  );

  const getImgStyles = (settings, slotId) => ({
    filter: `url(#filter-${slotId}) ${
      settings.filter === 'sepia'
        ? 'sepia(100%)'
        : settings.filter === 'bw'
        ? 'grayscale(100%)'
        : ''
    }`,
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: '100%',
    height: '100%',
    objectFit: settings.sizeMode === 'custom' ? 'contain' : settings.sizeMode,
    objectPosition:
      settings.posMode !== 'custom'
        ? { center: '50% 50%', top: '50% 0%', bottom: '50% 100%' }[
            settings.posMode
          ] || 'center'
        : 'initial',
    transform: `
      translate(-50%, -50%) 
      translate(${
        settings.posMode === 'custom' ? settings.posOffset.x : 0
      }px, ${settings.posMode === 'custom' ? settings.posOffset.y : 0}px) 
      scale(${settings.sizeMode === 'custom' ? settings.customScale / 100 : 1})
      rotate(${settings.rotation}deg)
    `,
  });

  const strip1 = slots.slice(0, 5);
  const strip2 = slots.slice(5, 10);

  const renderSlot = (slot) => {
    const isSelected = selectedSlotId === slot.id;
    return (
      <div
        key={slot.id}
        onClick={() => slot.image && setSelectedSlotId(slot.id)}
        className={`flex-1 relative bg-white border cursor-pointer transition-colors w-full
          ${
            isSelected
              ? 'border-2 border-[#d11919] ring-2 ring-[#d11919] ring-offset-2 z-10'
              : 'border-gray-800'
          }
        `}
      >
        <div
          className={`absolute inset-0 flex items-center justify-center transition-colors ${
            isSelected
              ? 'bg-[#e0e0e0] overflow-visible'
              : 'bg-[#e0e0e0] overflow-hidden'
          }`}
          onMouseDown={(e) => {
            if (slot.image) {
              e.stopPropagation();
              handleMouseDown(
                e,
                slot.id,
                slot.settings.posMode,
                slot.settings.posOffset
              );
            }
          }}
        >
          {slot.image ? (
            <>
              <div className="absolute inset-0 overflow-hidden z-10 bg-white">
                <img
                  src={slot.image}
                  alt="Cabina Photo"
                  className={`${
                    slot.settings.posMode === 'custom' ? 'cursor-move' : ''
                  }`}
                  draggable="false"
                  style={getImgStyles(slot.settings, slot.id)}
                />
              </div>
              {isSelected &&
                (slot.settings.sizeMode === 'custom' ||
                  slot.settings.posMode === 'custom') && (
                  <div className="absolute inset-0 overflow-visible opacity-[0.35] pointer-events-none z-0">
                    <img
                      src={slot.image}
                      alt=""
                      draggable="false"
                      style={getImgStyles(slot.settings, slot.id)}
                    />
                  </div>
                )}
            </>
          ) : (
            <label className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors z-20 bg-gray-300/50 text-gray-500">
              <Plus className="w-6 h-6" />
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={(e) => handleSingleUpload(e, slot.id)}
              />
            </label>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex w-full h-full relative">
      {renderSVGFilters()}

      {deleteModal.open && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
          <div
            className={`${theme.bgSidebar} p-6 rounded-xl border ${theme.border} max-w-sm w-full text-center`}
          >
            <h3 className="text-lg font-bold mb-2">Eliminar foto</h3>
            <p className={`${theme.textMuted} text-sm mb-6`}>
              ¿Estás seguro que deseas eliminar esta foto de la cabina?
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setDeleteModal({ open: false, slotId: null })}
                className={`px-4 py-2 rounded-lg ${theme.inputBg} hover:bg-gray-700 transition-colors`}
              >
                Cancelar
              </button>
              <button
                onClick={handleDeleteConfirm}
                className={`px-4 py-2 rounded-lg ${theme.accentRed} ${theme.accentRedHover} transition-colors`}
              >
                Sí, eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Area */}
      <div
        className={`flex-1 flex flex-col h-full overflow-y-auto ${theme.bgCanvas}`}
      >
        <div
          className={`flex items-center justify-between px-8 py-6 sticky top-0 ${theme.bgCanvas} z-30 shadow-md border-b ${theme.border}`}
        >
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Foto Cabina</h1>
            <p className={`${theme.textMuted} text-sm mt-1`}>
              Arma tus tiras de fotos automáticas.
            </p>
          </div>
          <div className="flex gap-4">
            <label
              className={`cursor-pointer ${theme.inputBg} border ${theme.border} hover:border-[#d11919] px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2`}
            >
              <Plus className="w-4 h-4" /> Cargar fotos (Máx 10)
              <input
                type="file"
                multiple
                className="hidden"
                accept="image/*"
                onChange={handleMultipleUpload}
              />
            </label>
            <button
              onClick={handleExport}
              disabled={isExporting}
              className={`${theme.accentRed} ${theme.accentRedHover} disabled:opacity-50 text-white px-5 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors shadow-lg`}
            >
              {isExporting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              {isExporting ? 'Exportando...' : 'Exportar hoja...'}
            </button>
          </div>
        </div>

        <div className="p-8 flex flex-col items-center pb-32 w-full">
          <div
            className="relative transition-all mt-4"
            style={{
              transform: 'scale(0.85)',
              transformOrigin: 'top center',
              marginBottom: '-10%',
            }}
          >
            <div
              ref={sheetRef}
              className="bg-white relative flex justify-between shadow-2xl p-6"
              style={{
                width: `${CABINA_PAPER_SIZE.w}px`,
                height: `${CABINA_PAPER_SIZE.h}px`,
              }}
            >
              <div className="w-[47%] h-full border border-black p-3 bg-white flex flex-col gap-3">
                {strip1.map(renderSlot)}
              </div>
              <div className="w-[47%] h-full border border-black p-3 bg-white flex flex-col gap-3">
                {strip2.map(renderSlot)}
              </div>
            </div>
          </div>
          <div className="mt-8 bg-[#cfcfcf] text-black text-sm px-4 py-2 rounded flex items-center gap-2 font-bold">
            Hoja fija: 15x21 cm
          </div>
        </div>
      </div>

      <div
        className={`w-[340px] h-full flex-shrink-0 ${theme.bgSidebar} flex flex-col overflow-y-auto ${theme.border} border-l shadow-[-10px_0_30px_rgba(0,0,0,0.5)] z-20 relative`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <Sliders className={`w-5 h-5 ${theme.accentText}`} />
              <h2 className="text-lg font-bold tracking-tight">Edición</h2>
            </div>
            {activeSettings && (
              <button
                onClick={() =>
                  setDeleteModal({ open: true, slotId: selectedSlotId })
                }
                className="p-2 hover:bg-[#2a2a2a] rounded-lg text-gray-400 hover:text-red-500 transition-colors"
                title="Eliminar foto de la tira"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
          </div>

          {!activeSettings ? (
            <div className={`text-sm ${theme.textMuted} text-center mt-10`}>
              Selecciona una foto de la tira para editar sus propiedades.
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-5`}
                >
                  Luces
                </h3>
                <div className="mb-5">
                  <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-medium">Sombras</label>
                    <span className="text-xs text-gray-400">
                      {activeSettings.shadows}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    value={activeSettings.shadows}
                    onChange={(e) =>
                      updateSettings('shadows', Number(e.target.value))
                    }
                    className="w-full accent-gray-400 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div className="mb-5">
                  <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-medium">
                      Luminosidad (Brillo)
                    </label>
                    <span className="text-xs text-gray-400">
                      {activeSettings.brightness}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={activeSettings.brightness}
                    onChange={(e) =>
                      updateSettings('brightness', Number(e.target.value))
                    }
                    className="w-full accent-white h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div className="mb-5">
                  <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-medium">Contraste</label>
                    <span className="text-xs text-gray-400">
                      {activeSettings.contrast}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={activeSettings.contrast}
                    onChange={(e) =>
                      updateSettings('contrast', Number(e.target.value))
                    }
                    className="w-full accent-gray-300 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              <div className="mb-8 border-t border-[#2a2a2a] pt-6">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-5`}
                >
                  Color
                </h3>
                {[
                  { id: 'c', label: 'C', color: 'accent-cyan-400' },
                  { id: 'm', label: 'M', color: 'accent-pink-500' },
                  { id: 'y', label: 'Y', color: 'accent-yellow-400' },
                  { id: 'k', label: 'K', color: 'accent-gray-400' },
                ].map((canal) => (
                  <div key={canal.id} className="mb-4 flex items-center">
                    <label className="text-xs font-medium w-4">
                      {canal.label}
                    </label>
                    <input
                      type="range"
                      min="-50"
                      max="50"
                      value={activeSettings.cmyk[canal.id]}
                      onChange={(e) =>
                        updateSettings(
                          `cmyk.${canal.id}`,
                          Number(e.target.value)
                        )
                      }
                      className={`flex-1 ${canal.color} h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer mx-3`}
                    />
                  </div>
                ))}
              </div>

              <div className="mb-8 border-t border-[#2a2a2a] pt-6">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-4`}
                >
                  Filtro
                </h3>
                <div className="relative">
                  <select
                    className={`w-full appearance-none ${theme.inputBg} text-white py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none border ${theme.border}`}
                    value={activeSettings.filter}
                    onChange={(e) => updateSettings('filter', e.target.value)}
                  >
                    <option value="none">Ninguno</option>
                    <option value="sepia">Cepia</option>
                    <option value="bw">Blanco y Negro</option>
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-3 top-2.5 pointer-events-none text-gray-500" />
                </div>
              </div>

              <div className="border-t border-[#2a2a2a] pt-6 pb-20">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-4`}
                >
                  Tamaño y posición
                </h3>

                <div className="mb-4">
                  <label className="text-xs text-gray-400 block mb-2">
                    Tamaño (Ajuste)
                  </label>
                  <div className="relative">
                    <select
                      className={`w-full appearance-none ${theme.inputBg} text-white py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none border ${theme.border}`}
                      value={activeSettings.sizeMode}
                      onChange={(e) =>
                        updateSettings('sizeMode', e.target.value)
                      }
                    >
                      <option value="cover">Llenar (Cover)</option>
                      <option value="contain">Ajustar (Contain)</option>
                      <option value="custom">Libre (Escala)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 absolute right-3 top-2.5 pointer-events-none text-gray-500" />
                  </div>
                  {activeSettings.sizeMode === 'custom' && (
                    <div className="mt-3">
                      <div className="flex justify-between mb-1">
                        <label className="text-[10px] text-gray-400">
                          Zoom
                        </label>
                        <span className="text-[10px] text-gray-500">
                          {activeSettings.customScale}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="300"
                        value={activeSettings.customScale}
                        onChange={(e) =>
                          updateSettings('customScale', Number(e.target.value))
                        }
                        className="w-full accent-[#d11919] h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  <label className="text-xs text-gray-400 block mb-2">
                    Posición
                  </label>
                  <div className="relative">
                    <select
                      className={`w-full appearance-none ${theme.inputBg} text-white py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none border ${theme.border}`}
                      value={activeSettings.posMode}
                      onChange={(e) =>
                        updateSettings('posMode', e.target.value)
                      }
                    >
                      <option value="center">Centro</option>
                      <option value="top">Arriba</option>
                      <option value="bottom">Abajo</option>
                      <option value="custom">Manual (Arrastrar)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 absolute right-3 top-2.5 pointer-events-none text-gray-500" />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="text-xs text-gray-400 block mb-2">
                    Orientación
                  </label>
                  <button
                    onClick={() =>
                      updateSettings(
                        'rotation',
                        (activeSettings.rotation + 90) % 360
                      )
                    }
                    className={`w-full ${theme.inputBg} hover:bg-[#333] transition-colors text-white py-2 rounded-lg text-sm border ${theme.border} flex items-center justify-center gap-2`}
                  >
                    <RotateCw className="w-4 h-4 text-gray-400" />
                    Rotar 90°
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// --- DIAGRAMADOR DE FOTOS APP ---
// ==========================================

function DiagramadorApp() {
  const [photos, setPhotos] = useState([]);
  const [selectedPhotoId, setSelectedPhotoId] = useState(null);

  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, imgX: 0, imgY: 0 });
  const photoRefs = useRef({});

  const [deleteModal, setDeleteModal] = useState({
    open: false,
    photoId: null,
  });
  const [isExporting, setIsExporting] = useState(false);

  const handleMultipleUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    const urls = await Promise.all(
      files.map((file) => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (ev) => resolve(ev.target.result);
          reader.readAsDataURL(file);
        });
      })
    );

    const newPhotos = urls.map((url) => ({
      id: `diag-${Date.now()}-${Math.random()}`,
      image: url,
      size: '20x25',
      settings: { ...DEFAULT_POLAROID_SETTINGS },
    }));

    setPhotos((prev) => [...prev, ...newPhotos]);
  };

  const updatePhoto = (photoId, updates) => {
    setPhotos((prev) =>
      prev.map((p) => (p.id === photoId ? { ...p, ...updates } : p))
    );
  };

  const updateSettings = (key, value) => {
    if (!selectedPhotoId) return;
    setPhotos((prev) =>
      prev.map((p) => {
        if (p.id !== selectedPhotoId) return p;
        if (key.includes('.')) {
          const [obj, prop] = key.split('.');
          return {
            ...p,
            settings: {
              ...p.settings,
              [obj]: { ...p.settings[obj], [prop]: value },
            },
          };
        }
        return { ...p, settings: { ...p.settings, [key]: value } };
      })
    );
  };

  const handleDeleteConfirm = () => {
    setPhotos((prev) => prev.filter((p) => p.id !== deleteModal.photoId));
    if (selectedPhotoId === deleteModal.photoId) setSelectedPhotoId(null);
    setDeleteModal({ open: false, photoId: null });
  };

  const handleExport = async () => {
    if (photos.length === 0)
      return alert('Agrega al menos una foto antes de exportar.');

    const baseName = prompt(
      'Ingresa el nombre base para los archivos:',
      'foto_diagramada'
    );
    if (!baseName) return;

    setIsExporting(true);
    try {
      for (let i = 0; i < photos.length; i++) {
        const photo = photos[i];
        const element = photoRefs.current[photo.id];
        if (element) {
          const canvas = await window.html2canvas(element, {
            scale: 2,
            backgroundColor: '#ffffff',
            useCORS: true,
            allowTaint: true,
          });
          const link = document.createElement('a');
          link.download = `${baseName}_${i + 1}.jpg`;
          link.href = canvas.toDataURL('image/jpeg', 0.9);
          link.click();
          await new Promise((res) => setTimeout(res, 500));
        }
      }
    } catch (err) {
      console.error(err);
      alert('Error al exportar');
    }
    setIsExporting(false);
  };

  const handleMouseDown = (e, photoId, posMode, posOffset) => {
    if (posMode !== 'custom') return;
    setSelectedPhotoId(photoId);
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      imgX: posOffset.x,
      imgY: posOffset.y,
      photoId,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const { x, y, imgX, imgY, photoId } = dragStart.current;
      setPhotos((prev) =>
        prev.map((p) => {
          if (p.id !== photoId) return p;
          return {
            ...p,
            settings: {
              ...p.settings,
              posOffset: {
                x: imgX + (e.clientX - x),
                y: imgY + (e.clientY - y),
              },
            },
          };
        })
      );
    };

    const handleMouseUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const activePhoto = photos.find((p) => p.id === selectedPhotoId);
  const activeSettings = activePhoto ? activePhoto.settings : null;

  const renderSVGFilters = () => (
    <svg width="0" height="0" className="absolute pointer-events-none">
      <defs>
        {photos.map((photo) => {
          const { cmyk, contrast, highlights, shadows, brightness } =
            photo.settings;
          return (
            <filter id={`filter-${photo.id}`} key={photo.id}>
              <feColorMatrix
                type="matrix"
                values={`${1 - cmyk.c / 100} 0 0 0 0 0 ${
                  1 - cmyk.m / 100
                } 0 0 0 0 0 ${1 - cmyk.y / 100} 0 0 0 0 0 ${
                  1 - cmyk.k / 100
                } 0`}
              />
              <feComponentTransfer>
                <feFuncR
                  type="linear"
                  slope={(contrast / 100) * (highlights / 100)}
                  intercept={shadows / 100 + (brightness - 100) / 200}
                />
                <feFuncG
                  type="linear"
                  slope={(contrast / 100) * (highlights / 100)}
                  intercept={shadows / 100 + (brightness - 100) / 200}
                />
                <feFuncB
                  type="linear"
                  slope={(contrast / 100) * (highlights / 100)}
                  intercept={shadows / 100 + (brightness - 100) / 200}
                />
              </feComponentTransfer>
            </filter>
          );
        })}
      </defs>
    </svg>
  );

  const getImgStyles = (settings, photoId) => ({
    filter: `url(#filter-${photoId}) ${
      settings.filter === 'sepia'
        ? 'sepia(100%)'
        : settings.filter === 'bw'
        ? 'grayscale(100%)'
        : ''
    }`,
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: '100%',
    height: '100%',
    objectFit: settings.sizeMode === 'custom' ? 'contain' : settings.sizeMode,
    objectPosition:
      settings.posMode !== 'custom'
        ? { center: '50% 50%', top: '50% 0%', bottom: '50% 100%' }[
            settings.posMode
          ] || 'center'
        : 'initial',
    transform: `
      translate(-50%, -50%) 
      translate(${
        settings.posMode === 'custom' ? settings.posOffset.x : 0
      }px, ${settings.posMode === 'custom' ? settings.posOffset.y : 0}px) 
      scale(${settings.sizeMode === 'custom' ? settings.customScale / 100 : 1})
      rotate(${settings.rotation}deg)
    `,
  });

  return (
    <div className="flex w-full h-full relative">
      {renderSVGFilters()}

      {deleteModal.open && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
          <div
            className={`${theme.bgSidebar} p-6 rounded-xl border ${theme.border} max-w-sm w-full text-center`}
          >
            <h3 className="text-lg font-bold mb-2">Eliminar contenedor</h3>
            <p className={`${theme.textMuted} text-sm mb-6`}>
              ¿Estás seguro que deseas eliminar esta foto diagramada por
              completo?
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setDeleteModal({ open: false, photoId: null })}
                className={`px-4 py-2 rounded-lg ${theme.inputBg} hover:bg-gray-700 transition-colors`}
              >
                Cancelar
              </button>
              <button
                onClick={handleDeleteConfirm}
                className={`px-4 py-2 rounded-lg ${theme.accentRed} ${theme.accentRedHover} transition-colors`}
              >
                Sí, eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Area */}
      <div
        className={`flex-1 flex flex-col h-full overflow-y-auto ${theme.bgCanvas}`}
      >
        <div
          className={`flex items-center justify-between px-8 py-6 sticky top-0 ${theme.bgCanvas} z-30 shadow-md border-b ${theme.border}`}
        >
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Diagramador de fotos
            </h1>
            <p className={`${theme.textMuted} text-sm mt-1`}>
              Carga fotos y expórtalas de a una en distintos tamaños.
            </p>
          </div>
          <div className="flex gap-4">
            <label
              className={`cursor-pointer ${theme.inputBg} border ${theme.border} hover:border-[#d11919] px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2`}
            >
              <Plus className="w-4 h-4" /> Cargar fotos
              <input
                type="file"
                multiple
                className="hidden"
                accept="image/*"
                onChange={handleMultipleUpload}
              />
            </label>
            <button
              onClick={handleExport}
              disabled={photos.length === 0 || isExporting}
              className={`${theme.accentRed} ${theme.accentRedHover} disabled:opacity-50 text-white px-5 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors shadow-lg`}
            >
              {isExporting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              {isExporting ? 'Exportando...' : 'Exportar fotos...'}
            </button>
          </div>
        </div>

        <div className="p-8 pb-32">
          {photos.length === 0 ? (
            <div
              className={`w-full max-w-2xl mx-auto border-2 border-dashed border-[#444] rounded-2xl p-16 flex flex-col items-center justify-center text-center mt-10`}
            >
              <Layout className={`w-16 h-16 mb-4 ${theme.textMuted}`} />
              <h2 className="text-xl font-medium mb-2">
                No hay fotos en el diagramador
              </h2>
              <p className={`${theme.textMuted} mb-6`}>
                Sube tus fotos para empezar a ajustarlas a su medida
                correspondiente.
              </p>
              <label
                className={`cursor-pointer ${theme.accentRed} ${theme.accentRedHover} px-6 py-3 rounded-full font-medium transition-colors`}
              >
                Seleccionar fotos
                <input
                  type="file"
                  multiple
                  className="hidden"
                  accept="image/*"
                  onChange={handleMultipleUpload}
                />
              </label>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 max-w-7xl mx-auto justify-items-center items-start">
              {photos.map((photo) => {
                const sizeDef = DIAGRAMADOR_SIZES[photo.size];
                const trueW = sizeDef.w * MM_TO_PX;
                const trueH = sizeDef.h * MM_TO_PX;
                const UI_WIDTH = 450;
                const scale = UI_WIDTH / trueW;
                const isSelected = selectedPhotoId === photo.id;

                return (
                  <div
                    key={photo.id}
                    style={{ width: `${UI_WIDTH}px` }}
                    className="flex flex-col relative transition-all z-10"
                  >
                    <div
                      className={`relative cursor-pointer transition-all border border-gray-400 ${
                        isSelected
                          ? 'ring-4 ring-[#d11919] ring-offset-4 ring-offset-[#1f1f1f] shadow-2xl z-30'
                          : 'shadow-xl'
                      }`}
                      style={{ height: `${trueH * scale}px` }}
                      onClick={() => setSelectedPhotoId(photo.id)}
                    >
                      <div
                        ref={(el) => (photoRefs.current[photo.id] = el)}
                        style={{
                          width: `${trueW}px`,
                          height: `${trueH}px`,
                          transform: `scale(${scale})`,
                          transformOrigin: 'top left',
                          position: 'absolute',
                          top: 0,
                          left: 0,
                        }}
                        className={`bg-white overflow-hidden`}
                        onMouseDown={(e) => {
                          e.stopPropagation();
                          handleMouseDown(
                            e,
                            photo.id,
                            photo.settings.posMode,
                            photo.settings.posOffset
                          );
                        }}
                      >
                        <div className="absolute inset-0 z-10 bg-white overflow-hidden">
                          <img
                            src={photo.image}
                            style={getImgStyles(photo.settings, photo.id)}
                            draggable="false"
                          />
                        </div>

                        {isSelected &&
                          (photo.settings.sizeMode === 'custom' ||
                            photo.settings.posMode === 'custom') && (
                            <div className="absolute inset-0 overflow-visible opacity-[0.35] pointer-events-none z-0">
                              <img
                                src={photo.image}
                                style={getImgStyles(photo.settings, photo.id)}
                                draggable="false"
                              />
                            </div>
                          )}
                      </div>
                    </div>

                    <div className="w-full bg-[#d5d5d5] text-black text-sm px-4 py-2.5 flex items-center justify-between font-medium">
                      <span className="text-gray-700">
                        Tamaño hoja ({photo.size})
                      </span>
                      <div className="relative">
                        <select
                          className="appearance-none bg-transparent hover:bg-gray-300 transition-colors py-1 pl-2 pr-6 rounded-sm focus:outline-none cursor-pointer font-bold"
                          value={photo.size}
                          onChange={(e) =>
                            updatePhoto(photo.id, { size: e.target.value })
                          }
                        >
                          {Object.keys(DIAGRAMADOR_SIZES).map((k) => (
                            <option key={k} value={k}>
                              {DIAGRAMADOR_SIZES[k].name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-3 h-3 absolute right-1 top-2 pointer-events-none text-black" />
                      </div>
                    </div>
                  </div>
                );
              })}

              <label
                className="flex flex-col items-center justify-center border-2 border-dashed border-[#555] hover:border-[#d11919] cursor-pointer transition-colors text-gray-500 hover:text-[#d11919]"
                style={{ width: `450px`, minHeight: '300px' }}
              >
                <Plus className="w-12 h-12 mb-4" />
                <span className="text-lg font-medium">Subir nueva foto</span>
                <input
                  type="file"
                  multiple
                  className="hidden"
                  accept="image/*"
                  onChange={handleMultipleUpload}
                />
              </label>
            </div>
          )}
        </div>
      </div>

      {/* Editor Lateral */}
      <div
        className={`w-[340px] h-full flex-shrink-0 ${theme.bgSidebar} flex flex-col overflow-y-auto ${theme.border} border-l shadow-[-10px_0_30px_rgba(0,0,0,0.5)] z-40 relative`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <Sliders className={`w-5 h-5 ${theme.accentText}`} />
              <h2 className="text-lg font-bold tracking-tight">Edición</h2>
            </div>
            {activeSettings && (
              <button
                onClick={() =>
                  setDeleteModal({ open: true, photoId: selectedPhotoId })
                }
                className="p-2 hover:bg-[#2a2a2a] rounded-lg text-gray-400 hover:text-red-500 transition-colors"
                title="Eliminar contenedor"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
          </div>

          {!activeSettings ? (
            <div className={`text-sm ${theme.textMuted} text-center mt-10`}>
              Selecciona una foto diagramada para editar sus propiedades.
            </div>
          ) : (
            <>
              {/* Ajustes Básicos */}
              <div className="mb-8">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-5`}
                >
                  Luces
                </h3>
                <div className="mb-5">
                  <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-medium">Sombras</label>
                    <span className="text-xs text-gray-400">
                      {activeSettings.shadows}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    value={activeSettings.shadows}
                    onChange={(e) =>
                      updateSettings('shadows', Number(e.target.value))
                    }
                    className="w-full accent-gray-400 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div className="mb-5">
                  <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-medium">
                      Luminosidad (Brillo)
                    </label>
                    <span className="text-xs text-gray-400">
                      {activeSettings.brightness}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={activeSettings.brightness}
                    onChange={(e) =>
                      updateSettings('brightness', Number(e.target.value))
                    }
                    className="w-full accent-white h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div className="mb-5">
                  <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-medium">Contraste</label>
                    <span className="text-xs text-gray-400">
                      {activeSettings.contrast}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={activeSettings.contrast}
                    onChange={(e) =>
                      updateSettings('contrast', Number(e.target.value))
                    }
                    className="w-full accent-gray-300 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Color CMYK */}
              <div className="mb-8 border-t border-[#2a2a2a] pt-6">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-5`}
                >
                  Color
                </h3>
                {[
                  { id: 'c', label: 'C', color: 'accent-cyan-400' },
                  { id: 'm', label: 'M', color: 'accent-pink-500' },
                  { id: 'y', label: 'Y', color: 'accent-yellow-400' },
                  { id: 'k', label: 'K', color: 'accent-gray-400' },
                ].map((canal) => (
                  <div key={canal.id} className="mb-4 flex items-center">
                    <label className="text-xs font-medium w-4">
                      {canal.label}
                    </label>
                    <input
                      type="range"
                      min="-50"
                      max="50"
                      value={activeSettings.cmyk[canal.id]}
                      onChange={(e) =>
                        updateSettings(
                          `cmyk.${canal.id}`,
                          Number(e.target.value)
                        )
                      }
                      className={`flex-1 ${canal.color} h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer mx-3`}
                    />
                  </div>
                ))}
              </div>

              {/* Filtro */}
              <div className="mb-8 border-t border-[#2a2a2a] pt-6">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-4`}
                >
                  Filtro
                </h3>
                <div className="relative">
                  <select
                    className={`w-full appearance-none ${theme.inputBg} text-white py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none border ${theme.border}`}
                    value={activeSettings.filter}
                    onChange={(e) => updateSettings('filter', e.target.value)}
                  >
                    <option value="none">Ninguno</option>
                    <option value="sepia">Cepia</option>
                    <option value="bw">Blanco y Negro</option>
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-3 top-2.5 pointer-events-none text-gray-500" />
                </div>
              </div>

              {/* Tamaño y posición */}
              <div className="border-t border-[#2a2a2a] pt-6 pb-20">
                <h3
                  className={`text-xs uppercase font-bold tracking-wider ${theme.textMuted} mb-4`}
                >
                  Tamaño y posición
                </h3>

                <div className="mb-4">
                  <label className="text-xs text-gray-400 block mb-2">
                    Tamaño (Ajuste)
                  </label>
                  <div className="relative">
                    <select
                      className={`w-full appearance-none ${theme.inputBg} text-white py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none border ${theme.border}`}
                      value={activeSettings.sizeMode}
                      onChange={(e) =>
                        updateSettings('sizeMode', e.target.value)
                      }
                    >
                      <option value="cover">Llenar (Cover)</option>
                      <option value="contain">Ajustar (Contain)</option>
                      <option value="custom">Libre (Escala)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 absolute right-3 top-2.5 pointer-events-none text-gray-500" />
                  </div>
                  {activeSettings.sizeMode === 'custom' && (
                    <div className="mt-3">
                      <div className="flex justify-between mb-1">
                        <label className="text-[10px] text-gray-400">
                          Zoom
                        </label>
                        <span className="text-[10px] text-gray-500">
                          {activeSettings.customScale}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="300"
                        value={activeSettings.customScale}
                        onChange={(e) =>
                          updateSettings('customScale', Number(e.target.value))
                        }
                        className="w-full accent-[#d11919] h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  <label className="text-xs text-gray-400 block mb-2">
                    Posición
                  </label>
                  <div className="relative">
                    <select
                      className={`w-full appearance-none ${theme.inputBg} text-white py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none border ${theme.border}`}
                      value={activeSettings.posMode}
                      onChange={(e) =>
                        updateSettings('posMode', e.target.value)
                      }
                    >
                      <option value="center">Centro</option>
                      <option value="top">Arriba</option>
                      <option value="bottom">Abajo</option>
                      <option value="custom">Manual (Arrastrar)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 absolute right-3 top-2.5 pointer-events-none text-gray-500" />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="text-xs text-gray-400 block mb-2">
                    Orientación
                  </label>
                  <button
                    onClick={() =>
                      updateSettings(
                        'rotation',
                        (activeSettings.rotation + 90) % 360
                      )
                    }
                    className={`w-full ${theme.inputBg} hover:bg-[#333] transition-colors text-white py-2 rounded-lg text-sm border ${theme.border} flex items-center justify-center gap-2`}
                  >
                    <RotateCw className="w-4 h-4 text-gray-400" />
                    Rotar 90°
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// --- MAIN APP COMPONENT ---
// ==========================================

export default function App() {
  const [currentView, setCurrentView] = useState('home');

  useEffect(() => {
    if (!window.html2canvas) {
      const script = document.createElement('script');
      script.src =
        'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
      document.head.appendChild(script);
    }
    const fontLink = document.createElement('link');
    fontLink.href =
      'https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap';
    fontLink.rel = 'stylesheet';
    document.head.appendChild(fontLink);
  }, []);

  return (
    <div
      className={`h-screen w-full ${theme.bgApp} text-white font-['DM_Sans'] overflow-hidden flex flex-col`}
    >
      <header
        className={`${theme.bgSidebar} px-6 py-4 flex justify-between items-center ${theme.border} border-b z-20 shadow-md h-16 shrink-0`}
      >
        <div className="flex items-center gap-4">
          <div
            className="flex items-center gap-2 mr-4 cursor-pointer"
            onClick={() => setCurrentView('home')}
          >
            <div className="w-8 h-8 bg-black rounded-full border border-gray-600 flex items-center justify-center font-bold text-white relative overflow-hidden">
              <span className="text-[#d11919] absolute left-1">K</span>
              <span className="text-white absolute right-1">C</span>
            </div>
            <span className="font-bold tracking-wide text-sm hidden sm:block">
              KILOMETRO CERO
            </span>
          </div>
          {currentView !== 'home' && (
            <button
              onClick={() => setCurrentView('home')}
              className={`flex items-center text-sm font-medium ${theme.textMuted} hover:text-white transition-colors border-l ${theme.border} pl-4`}
            >
              <ChevronLeft className="w-4 h-4 mr-1" /> Volver al menú
            </button>
          )}
        </div>
      </header>

      <div className="flex-1 w-full h-full flex overflow-hidden relative">
        {currentView === 'home' && <HomeView onNavigate={setCurrentView} />}
        {currentView === 'fotocarne' && <FotocarneApp />}
        {currentView === 'polaroids' && <PolaroidsApp />}
        {currentView === 'cabina' && <FotoCabinaApp />}
        {currentView === 'diagramador' && <DiagramadorApp />}
        {currentView === 'souvenirs' && <SouvenirsApp />}
      </div>
    </div>
  );
}
