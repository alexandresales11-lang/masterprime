import React, { useState } from 'react';
import { HOTSPOT_AREAS, SERVICES, getWhatsAppLink } from '../data/content';
import { Scan, SunMedium, Sparkles, Wind, Armchair, Cpu, CheckCircle2, ArrowRight, ShieldAlert, Zap } from 'lucide-react';

export const DiagnosticTool: React.FC = () => {
  const [activeHotspotId, setActiveHotspotId] = useState<string>(HOTSPOT_AREAS[0].id);

  const activeHotspot = HOTSPOT_AREAS.find(h => h.id === activeHotspotId) || HOTSPOT_AREAS[0];
  const relatedService = SERVICES.find(s => s.id === activeHotspot.serviceId);

  const getHotspotIcon = (iconName: string) => {
    switch (iconName) {
      case 'SunMedium': return <SunMedium className="w-5 h-5 text-amber-400" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#00D4FF]" />;
      case 'Wind': return <Wind className="w-5 h-5 text-blue-400" />;
      case 'Armchair': return <Armchair className="w-5 h-5 text-cyan-400" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-emerald-400" />;
      default: return <Sparkles className="w-5 h-5 text-[#0070F3]" />;
    }
  };

  return (
    <section id="diagnostico" className="py-24 bg-[#07090e] relative overflow-hidden border-t border-slate-800/80">
      
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-radial-blue opacity-30 pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-[#0c1424] border border-[#0070F3]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#00D4FF] uppercase tracking-wider">
            <Scan className="w-3.5 h-3.5" />
            Raio-X Estético Master Prime
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            QUAL PROBLEMA SEU CARRO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] via-[#00A3FF] to-[#00D4FF] glow-blue-text">
              APRESENTA HOJE?
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Selecione uma área do veículo abaixo para conferir o diagnóstico e o tratamento recomendado pela Master Prime.
          </p>
        </div>

        {/* Hotspots Interactive Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
          
          {/* Left: Interactive Vehicle Selector Grid */}
          <div className="lg:col-span-6 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Selecione o ponto de atenção:
            </div>

            <div className="space-y-2.5">
              {HOTSPOT_AREAS.map((spot) => {
                const isActive = spot.id === activeHotspotId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(spot.id)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-[#0e172a] border-[#0070F3] shadow-lg shadow-[#0070F3]/25 scale-[1.02]'
                        : 'bg-[#06090e] border-slate-800 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`p-2.5 rounded-xl border ${
                        isActive ? 'bg-[#0070F3]/20 border-[#0070F3]' : 'bg-slate-900 border-slate-800'
                      }`}>
                        {getHotspotIcon(spot.iconName)}
                      </div>
                      <div>
                        <h4 className={`text-sm font-bold uppercase font-tech tracking-wide ${
                          isActive ? 'text-white' : 'text-slate-200'
                        }`}>
                          {spot.label}
                        </h4>
                        <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                          {spot.problem}
                        </p>
                      </div>
                    </div>

                    <div className={`w-3 h-3 rounded-full ${
                      isActive ? 'bg-[#00D4FF] shadow-[0_0_10px_#00D4FF]' : 'bg-slate-700'
                    }`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Diagnostic Card & Solution */}
          <div className="lg:col-span-6 bg-gradient-to-b from-[#0e1726] to-[#070b12] border border-[#0070F3]/50 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            
            <div className="absolute top-0 right-0 w-64 h-64 bg-radial-blue opacity-40 pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#06090e] border border-[#0070F3] rounded-xl shadow-[0_0_15px_rgba(0,112,243,0.3)]">
                  {getHotspotIcon(activeHotspot.iconName)}
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#00D4FF] uppercase tracking-wider">
                    Diagnóstico Selecionado
                  </span>
                  <h3 className="text-xl font-bold text-white uppercase font-heading">
                    {activeHotspot.label}
                  </h3>
                </div>
              </div>
            </div>

            {/* Problem Box */}
            <div className="relative z-10 bg-red-950/20 border border-red-900/40 rounded-xl p-4 space-y-1">
              <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" />
                Problema Identificado:
              </span>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {activeHotspot.problem}
              </p>
            </div>

            {/* Solution Box */}
            <div className="relative z-10 bg-blue-950/30 border border-[#0070F3]/50 rounded-xl p-4 space-y-2">
              <span className="text-[10px] font-bold text-[#00D4FF] uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#00D4FF]" />
                Solução Padrão Master Prime:
              </span>
              <p className="text-xs sm:text-sm font-semibold text-white leading-relaxed">
                {activeHotspot.solution}
              </p>
              {relatedService && (
                <div className="text-[11px] text-slate-300 pt-1 border-t border-blue-900/50">
                  Duração estimada: <strong className="text-white">{relatedService.duration}</strong>
                </div>
              )}
            </div>

            {/* Direct Action */}
            <div className="relative z-10 pt-2">
              <a
                href={getWhatsAppLink(`Olá Master Prime! Fiz o Raio-X do meu carro no site e preciso de uma solução para ${activeHotspot.label}. Como podemos agendar?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#0066FF] to-[#004dc7] hover:from-[#0070F3] hover:to-[#005ce6] text-white font-bold text-sm py-4 px-6 rounded-xl shadow-lg shadow-[#0070F3]/30 transition-all hover:scale-[1.02]"
              >
                <span>Agendar Tratamento para {activeHotspot.label}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
