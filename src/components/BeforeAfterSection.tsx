import React, { useState, useRef, useEffect } from 'react';
import { BEFORE_AFTER_CASES, getWhatsAppLink } from '../data/content';
import { Sparkles, SlidersHorizontal, CheckCircle, ArrowRight, Eye, Maximize2, X, ShieldCheck } from 'lucide-react';

export const BeforeAfterSection: React.FC = () => {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0-100
  const [isDragging, setIsDragging] = useState(false);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase = BEFORE_AFTER_CASES[activeCaseIndex];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  return (
    <section id="antes-depois" className="py-24 bg-[#07090e] relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-6xl h-96 bg-radial-blue-center opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 bg-[#0c1424] border border-[#0070F3]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#00D4FF] uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            Resultados Reais & Comprovados
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            TRANSFORMAÇÕES REAIS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] via-[#00A3FF] to-[#00D4FF] glow-blue-text">
              ANTES & DEPOIS
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Arraste a barra central para comparar o estado original do veículo com o acabamento impecável entregue pela equipe Master Prime.
          </p>
        </div>

        {/* Case Selection Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8">
          {BEFORE_AFTER_CASES.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveCaseIndex(idx);
                setSliderPosition(50);
              }}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                activeCaseIndex === idx
                  ? 'bg-gradient-to-r from-[#0066FF] to-[#0047b3] text-white shadow-lg shadow-[#0070F3]/30 border border-[#0099FF]'
                  : 'bg-[#0d131f] text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-current opacity-80" />
              <span>{item.title}</span>
            </button>
          ))}
        </div>

        {/* Main Comparison Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0b101b] border border-slate-800/90 rounded-2xl p-4 sm:p-8 shadow-2xl">
          
          {/* Left: Interactive Draggable Slider */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            <div className="w-full flex items-center justify-between mb-3 text-xs text-slate-400 px-1">
              <span className="flex items-center gap-1 text-red-400 font-semibold uppercase">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                Antes (Estado Inicial)
              </span>
              <span className="text-[11px] text-slate-500 flex items-center gap-1 font-mono">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#0070F3]" />
                Arraste o cursor
              </span>
              <span className="flex items-center gap-1 text-emerald-400 font-semibold uppercase">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Depois (Master Prime)
              </span>
            </div>

            {/* Comparison Container */}
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseDown={handleMouseDown}
              onTouchMove={handleTouchMove}
              className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-xl overflow-hidden cursor-ew-resize select-none border border-[#0070F3]/30 shadow-2xl bg-black"
            >
              {/* After Image (Full Background) */}
              <img
                src={activeCase.afterImg}
                alt={`${activeCase.title} - Depois`}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />

              {/* Before Image (Clipped Left Layer) */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={activeCase.beforeImg}
                  alt={`${activeCase.title} - Antes`}
                  className="absolute inset-y-0 left-0 w-full h-full object-cover max-w-none"
                  style={{
                    width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
                    height: '100%'
                  }}
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Badges on images */}
              <div className="absolute top-3 left-3 bg-red-950/90 backdrop-blur-md border border-red-700/80 text-red-200 text-xs font-bold px-3 py-1 rounded-md pointer-events-none shadow-md">
                ANTES
              </div>
              <div className="absolute top-3 right-3 bg-emerald-950/90 backdrop-blur-md border border-emerald-600/80 text-emerald-200 text-xs font-bold px-3 py-1 rounded-md pointer-events-none shadow-md">
                DEPOIS MASTER PRIME
              </div>

              {/* Central Divider Handle */}
              <div
                className="absolute inset-y-0 w-1 bg-white shadow-[0_0_15px_#00D4FF] pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0070F3] border-2 border-white text-white flex items-center justify-center shadow-lg shadow-[#0070F3]/60 cursor-grab active:cursor-grabbing">
                  <SlidersHorizontal className="w-5 h-5" />
                </div>
              </div>

              {/* Fullscreen view button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsZoomModalOpen(true);
                }}
                className="absolute bottom-3 right-3 p-2 bg-[#07090e]/80 hover:bg-[#0070F3] text-white rounded-lg border border-slate-700 backdrop-blur-sm transition-all shadow-lg"
                title="Ampliar Imagens"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Helper presets */}
            <div className="w-full flex justify-center gap-3 mt-4">
              <button
                onClick={() => setSliderPosition(100)}
                className="px-3 py-1 text-xs bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-md border border-slate-800"
              >
                Ver 100% Antes
              </button>
              <button
                onClick={() => setSliderPosition(50)}
                className="px-3 py-1 text-xs bg-[#0070F3]/20 hover:bg-[#0070F3]/30 text-blue-300 rounded-md border border-[#0070F3]/40 font-semibold"
              >
                Centralizar 50/50
              </button>
              <button
                onClick={() => setSliderPosition(0)}
                className="px-3 py-1 text-xs bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-md border border-slate-800"
              >
                Ver 100% Depois
              </button>
            </div>

          </div>

          {/* Right: Detailed Case Breakdown */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-[11px] font-bold text-[#00D4FF] uppercase tracking-wider font-tech bg-blue-950/60 border border-blue-800 px-3 py-1 rounded-full">
                {activeCase.service}
              </span>
              <h3 className="text-2xl font-bold text-white uppercase mt-2 font-heading">
                {activeCase.title}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Veículo: <span className="text-slate-200 font-semibold">{activeCase.vehicle}</span>
              </p>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed bg-[#06090e] p-4 rounded-xl border border-slate-800">
              {activeCase.description}
            </p>

            <div className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">
                Benefícios Conquistados:
              </h4>
              <ul className="space-y-2">
                {activeCase.benefits.map((benefit, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct WhatsApp CTA for this specific result */}
            <div className="pt-2">
              <a
                href={getWhatsAppLink(`Olá Master Prime! Vi o resultado de "${activeCase.title}" no site e quero fazer um orçamento similar para o meu veículo!`)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#0066FF] to-[#004dc7] hover:from-[#0070F3] hover:to-[#005ce6] text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-lg shadow-[#0070F3]/30 transition-all hover:scale-[1.02]"
              >
                <span>Quero Esse Resultado no Meu Carro</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

      </div>

      {/* Fullscreen Zoom Lightbox Modal */}
      {isZoomModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-center items-center p-4">
          <button
            onClick={() => setIsZoomModalOpen(false)}
            className="absolute top-4 right-4 p-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full border border-slate-700 focus:outline-none"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-5xl w-full space-y-4">
            <h3 className="text-xl font-bold text-white text-center">
              {activeCase.title} - Comparação Lado a Lado
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="bg-red-950/80 text-red-300 text-xs font-bold px-3 py-1.5 rounded-lg border border-red-800 text-center">
                  ANTES - ESTADO ORIGINAL
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-800 max-h-[70vh]">
                  <img
                    src={activeCase.beforeImg}
                    alt="Antes"
                    className="w-full h-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="bg-emerald-950/80 text-emerald-300 text-xs font-bold px-3 py-1.5 rounded-lg border border-emerald-800 text-center">
                  DEPOIS - PADRÃO MASTER PRIME
                </div>
                <div className="rounded-xl overflow-hidden border border-[#0070F3] shadow-[0_0_20px_rgba(0,112,243,0.3)] max-h-[70vh]">
                  <img
                    src={activeCase.afterImg}
                    alt="Depois"
                    className="w-full h-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
