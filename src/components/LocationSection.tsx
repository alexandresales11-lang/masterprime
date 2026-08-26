import React, { useState } from 'react';
import { COMPANY_INFO, getWhatsAppLink } from '../data/content';
import { MapPin, Phone, Instagram, Clock, Copy, Check, Navigation, ExternalLink, ShieldCheck, Coffee, Wifi, Shield } from 'lucide-react';

export const LocationSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(COMPANY_INFO.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="localizacao" className="py-24 bg-[#090d15] relative overflow-hidden border-t border-slate-800/80">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-radial-blue opacity-35 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-[#0c1424] border border-[#0070F3]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#00D4FF] uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" />
            Unidade Física em Jacobina / BA
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            ESTÚDIO CENTRAL <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] via-[#00A3FF] to-[#00D4FF] glow-blue-text">
              FÁCIL ACESSO NO CENTRO
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Venha nos fazer uma visita para um diagnóstico presencial sem compromisso e um café especial.
          </p>
        </div>

        {/* Location & Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Contact Info & Action Cards */}
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
            
            <div className="space-y-4">
              
              {/* Address Box */}
              <div className="bg-[#0b101a] border border-slate-800 p-6 rounded-2xl space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="p-3 bg-[#06090e] border border-[#0070F3] rounded-xl text-[#0070F3] shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Endereço Oficial
                      </h3>
                      <p className="text-base sm:text-lg font-bold text-white mt-1 leading-snug">
                        {COMPANY_INFO.address}
                      </p>
                      <p className="text-xs text-[#00D4FF] mt-0.5">
                        Jacobina - Bahia
                      </p>
                    </div>
                  </div>
                </div>

                {/* Copy and GPS buttons */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold border border-slate-800 transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Endereço Copiado!' : 'Copiar Endereço'}</span>
                  </button>

                  <a
                    href={COMPANY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0070F3]/20 hover:bg-[#0070F3]/30 text-blue-300 rounded-xl text-xs font-semibold border border-[#0070F3]/40 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#0070F3]" />
                    <span>Abrir Google Maps</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>

                  <a
                    href={COMPANY_INFO.wazeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-cyan-950/40 hover:bg-cyan-900/40 text-cyan-300 rounded-xl text-xs font-semibold border border-cyan-800/60 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Navegar no Waze</span>
                  </a>
                </div>
              </div>

              {/* Hours & Contacts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Hours */}
                <div className="bg-[#0b101a] border border-slate-800 p-5 rounded-2xl space-y-2">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider">
                    <Clock className="w-4 h-4 text-[#0070F3]" />
                    Horário de Funcionamento
                  </div>
                  <p className="text-sm font-bold text-white">
                    {COMPANY_INFO.openingHours}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Domingos fechado para manutenção.
                  </p>
                </div>

                {/* WhatsApp Direct */}
                <div className="bg-[#0b101a] border border-slate-800 p-5 rounded-2xl space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                    <Phone className="w-4 h-4" />
                    WhatsApp Direto
                  </div>
                  <p className="text-sm font-bold text-white font-mono">
                    {COMPANY_INFO.phone}
                  </p>
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-[11px] text-[#00D4FF] hover:underline font-semibold"
                  >
                    Iniciar conversa agora →
                  </a>
                </div>

              </div>

              {/* Facility Highlights / Comfort */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#06090e] border border-slate-800/80 p-3 rounded-xl text-center space-y-1">
                  <Coffee className="w-4 h-4 text-amber-400 mx-auto" />
                  <div className="text-[10px] font-bold text-slate-300 uppercase">Café Gourmet</div>
                </div>
                <div className="bg-[#06090e] border border-slate-800/80 p-3 rounded-xl text-center space-y-1">
                  <Wifi className="w-4 h-4 text-[#00D4FF] mx-auto" />
                  <div className="text-[10px] font-bold text-slate-300 uppercase">Wi-Fi Rápido</div>
                </div>
                <div className="bg-[#06090e] border border-slate-800/80 p-3 rounded-xl text-center space-y-1">
                  <Shield className="w-4 h-4 text-emerald-400 mx-auto" />
                  <div className="text-[10px] font-bold text-slate-300 uppercase">Segurança 24h</div>
                </div>
              </div>

            </div>

            {/* Direct WhatsApp Callout Button */}
            <a
              href={getWhatsAppLink("Olá! Gostaria de agendar uma visita na Master Prime no Centro de Jacobina.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#0066FF] to-[#004dc7] hover:from-[#0070F3] hover:to-[#005ce6] text-white font-bold text-sm py-4 px-6 rounded-xl shadow-lg shadow-[#0070F3]/30 transition-all hover:scale-[1.02]"
            >
              <span>Agendar Minha Visita na Master Prime</span>
            </a>

          </div>

          {/* Right: Embedded Map Frame Mockup with Jacobina Center */}
          <div className="lg:col-span-6 bg-[#0b101a] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
            
            {/* Top Map Header */}
            <div className="bg-[#070a10] px-5 py-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                <span className="text-xs font-mono text-slate-400 ml-2">Jacobina/BA • Centro</span>
              </div>
              <span className="text-[10px] font-bold uppercase text-[#0070F3] bg-blue-950 px-2 py-0.5 rounded">
                Localização Premium
              </span>
            </div>

            {/* Interactive Map Iframe centered on Jacobina BA */}
            <div className="relative flex-1 min-h-[360px] bg-slate-900">
              <iframe
                title="Mapa Master Prime Jacobina"
                src="https://maps.google.com/maps?q=Rua+Duque+de+Caxias+430+Jacobina+Bahia&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full min-h-[360px] border-0 filter grayscale-[20%] contrast-110 opacity-90"
                allowFullScreen
                loading="lazy"
              />

              {/* Floating Overlay Badge on Map */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-[#07090e]/95 border border-[#0070F3]/60 p-4 rounded-2xl backdrop-blur-md shadow-2xl flex items-center gap-3">
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt="Master Prime"
                  className="h-10 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="text-xs font-bold text-white uppercase font-tech">
                    MASTER PRIME ESTÉTICA AUTOMOTIVA
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Rua Duque de Caxias, 430 – Centro
                  </div>
                  <div className="text-[10px] text-emerald-400 font-bold mt-0.5">
                    ● Aberto para atendimento presencial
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
