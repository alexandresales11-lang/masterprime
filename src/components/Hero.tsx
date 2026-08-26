import React from 'react';
import { COMPANY_INFO, getWhatsAppLink, FOUR_PILLARS } from '../data/content';
import { Car, Sparkles, ShieldCheck, UserCheck, MessageSquare, ArrowRight, CheckCircle2, Star, Calculator, Award } from 'lucide-react';

interface HeroProps {
  onScrollToSimulator?: () => void;
  onScrollToBeforeAfter?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToSimulator, onScrollToBeforeAfter }) => {
  const iconMap: Record<string, React.ReactNode> = {
    Car: <Car className="w-5 h-5 text-[#0070F3]" />,
    Sparkles: <Sparkles className="w-5 h-5 text-[#0070F3]" />,
    ShieldCheck: <ShieldCheck className="w-5 h-5 text-[#0070F3]" />,
    UserCheck: <UserCheck className="w-5 h-5 text-[#0070F3]" />,
  };

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center pt-8 pb-16 overflow-hidden bg-[#07090e]">
      {/* Studio Lighting Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-radial-blue pointer-events-none opacity-80" />
      
      {/* Overhead Detailing Neon Light Bars */}
      <div className="absolute top-0 left-1/4 w-72 sm:w-96 h-[2px] bg-gradient-to-r from-transparent via-[#00D4FF] to-transparent shadow-[0_0_20px_#00D4FF] opacity-70 -rotate-6" />
      <div className="absolute top-0 right-1/4 w-72 sm:w-96 h-[2px] bg-gradient-to-r from-transparent via-[#0070F3] to-transparent shadow-[0_0_20px_#0070F3] opacity-70 rotate-6" />
      
      {/* Studio Background Grid */}
      <div className="absolute inset-0 bg-studio-grid opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top Brand Badge */}
            <div className="inline-flex items-center gap-2 bg-[#0c121e] border border-[#0070F3]/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-200 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-[#0070F3] animate-pulse"></span>
              <span className="text-slate-400">ESTÉTICA AUTOMOTIVA PREMIUM</span>
              <span className="text-[#0070F3] font-bold">📍 JACOBINA / BA</span>
            </div>

            {/* Main Headline reproducing flyer typography & impact */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.05]">
                LAVAGEM <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] via-[#0099FF] to-[#00D4FF] glow-blue-text">
                  PREMIUM
                </span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl font-tech font-bold uppercase tracking-wider text-slate-300">
                O PADRÃO QUE <span className="text-[#0070F3] underline decoration-[#0070F3]/40 underline-offset-4">SEU CARRO</span> MERECE.
              </p>
            </div>

            {/* Official Mission Slogan */}
            <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl font-normal">
              {COMPANY_INFO.slogan}
            </p>

            {/* Mobile-Only Studio Presentation Card (Visible on mobile/tablet, hidden on desktop) */}
            <div className="block lg:hidden my-6">
              <div className="relative rounded-2xl bg-gradient-to-b from-[#0c1626] to-[#06090f] p-1 border border-[#0070F3]/50 shadow-2xl shadow-[#0070F3]/25">
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-[#00D4FF] shadow-[0_0_12px_#00D4FF] rounded-full z-20" />
                <div className="relative rounded-xl overflow-hidden bg-[#07090e] shadow-xl">
                  <img
                    src="https://i.imgur.com/rTSOaOG.jpeg"
                    alt="Estúdio Master Prime Estética Automotiva"
                    className="w-full h-auto object-cover object-center rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                  {/* Bottom info bar */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#07090e]/95 via-[#07090e]/70 to-transparent p-3 pt-6 flex items-center justify-between text-[11px]">
                    <span className="text-slate-200 font-medium">
                      📍 Rua Duque de Caxias, 430 – Centro
                    </span>
                    <span className="text-[#00D4FF] font-bold">
                      Jacobina / BA
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Key 4 Pillars Quick List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {FOUR_PILLARS.map((pillar) => (
                <div 
                  key={pillar.id}
                  className="flex items-start gap-3 bg-[#0c121e]/80 border border-slate-800/90 hover:border-[#0070F3]/50 p-3 rounded-xl transition-all duration-300 hover:bg-[#101726]/90 group"
                >
                  <div className="p-2 rounded-lg bg-[#07090e] border border-slate-700/60 group-hover:border-[#0070F3]/60 group-hover:shadow-[0_0_15px_rgba(0,112,243,0.3)] transition-all shrink-0">
                    {iconMap[pillar.icon]}
                  </div>
                  <div>
                    <h2 className="text-xs sm:text-sm font-bold text-white uppercase font-tech tracking-wide group-hover:text-[#00D4FF] transition-colors">
                      {pillar.title}
                    </h2>
                    <p className="text-[11px] text-slate-400 leading-snug line-clamp-2 mt-0.5">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Call to Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                id="hero-whatsapp-btn"
                href={getWhatsAppLink("Olá! Gostaria de agendar uma Lavagem Premium na Master Prime Jacobina.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#0066FF] to-[#004dc7] hover:from-[#0070F3] hover:to-[#005ce6] text-white font-bold text-sm sm:text-base px-7 py-4 rounded-xl shadow-lg shadow-[#0070F3]/30 transition-all duration-300 hover:shadow-xl hover:shadow-[#0070F3]/50 hover:-translate-y-0.5 active:translate-y-0 text-center group"
              >
                <MessageSquare className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                <span>AGENDAR NO WHATSAPP</span>
                <ArrowRight className="w-4 h-4 text-white/80 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#simulador"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#simulador')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#0d131f] hover:bg-[#131b2c] text-slate-200 hover:text-white border border-slate-700 hover:border-[#0070F3]/60 font-semibold text-sm sm:text-base px-6 py-4 rounded-xl transition-all duration-200 text-center"
              >
                <Calculator className="w-4 h-4 text-[#0070F3]" />
                <span>Simulador de Orçamento</span>
              </a>
            </div>

            {/* Trust Indicators Footer */}
            <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-400 border-t border-slate-800/80">
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="font-semibold text-white">5.0 / 5.0</span>
                <span>Avaliações Reais</span>
              </div>
              <div className="h-3 w-px bg-slate-800 hidden sm:block"></div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0070F3]" />
                <span>Produtos Homologados Vonixx & Menzerna</span>
              </div>
              <div className="h-3 w-px bg-slate-800 hidden sm:block"></div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-emerald-400" />
                <span>Garantia de Acabamento Impecável</span>
              </div>
            </div>

          </div>

          {/* Right Column: Studio Showcase Photo (Desktop only) */}
          <div className="hidden lg:block lg:col-span-5 relative">
            
            {/* Glowing Accent Frame */}
            <div className="relative rounded-2xl bg-gradient-to-b from-[#0c1626] to-[#06090f] p-1.5 border border-[#0070F3]/50 shadow-2xl shadow-[#0070F3]/25">
              
              {/* Studio Light overhead accent */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-48 h-1 bg-[#00D4FF] shadow-[0_0_15px_#00D4FF] rounded-full z-20" />

              <div className="relative rounded-xl overflow-hidden bg-[#07090e] shadow-2xl group">
                <img
                  src="https://i.imgur.com/rTSOaOG.jpeg"
                  alt="Estúdio Master Prime Estética Automotiva"
                  className="w-full h-auto max-h-[520px] object-cover object-center rounded-xl transform transition-transform duration-500 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle bottom info bar */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#07090e]/90 via-[#07090e]/60 to-transparent p-4 pt-8">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-200 font-medium">
                      📍 Rua Duque de Caxias, 430 – Centro
                    </span>
                    <span className="text-[#00D4FF] font-bold">
                      Atendimento Premium
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
