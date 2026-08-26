import React from 'react';
import { COMPANY_INFO, getWhatsAppLink, SERVICES } from '../data/content';
import { Instagram, MapPin, Phone, Mail, Clock, ArrowUp, Sparkles, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#04060a] border-t border-slate-800/80 text-slate-400 relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-radial-blue opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Col 1: Brand & Bio (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={COMPANY_INFO.logoUrl}
                alt="Master Prime Estética Automotiva"
                className="h-12 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="block font-tech text-lg font-bold tracking-widest text-white leading-none">
                  MASTER <span className="text-[#0070F3]">PRIME</span>
                </span>
                <span className="block text-[9px] uppercase tracking-[0.25em] text-slate-400 font-medium">
                  Estética Automotiva
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
              {COMPANY_INFO.slogan}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={COMPANY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-slate-900 hover:bg-pink-950/60 hover:text-pink-400 text-slate-300 rounded-xl border border-slate-800 transition-all hover:scale-110"
                aria-label="Instagram Master Prime"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-slate-900 hover:bg-emerald-950/60 hover:text-emerald-400 text-slate-300 rounded-xl border border-slate-800 transition-all hover:scale-110"
                aria-label="WhatsApp Master Prime"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Services Quick Links (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-tech">
              Tratamentos & Procedimentos
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {SERVICES.map((s) => (
                <a
                  key={s.id}
                  href="#servicos"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#servicos')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-[#00D4FF] transition-colors truncate"
                >
                  • {s.title}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Contact & Hours (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-tech">
              Contato & Localização
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#0070F3] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#0070F3] shrink-0" />
                <span className="font-mono text-white font-semibold">{COMPANY_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="w-3.5 h-3.5 text-pink-500 shrink-0" />
                <span>@{COMPANY_INFO.instagram}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.openingHours}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Master Prime Estética Automotiva. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[11px] text-slate-400">
              Jacobina - Bahia • O Padrão que seu Carro Merece
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 bg-slate-900 hover:bg-[#0070F3] text-slate-300 hover:text-white rounded-lg border border-slate-800 transition-colors cursor-pointer"
              aria-label="Voltar ao topo"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
