import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, getWhatsAppLink } from '../data/content';
import { MessageSquare, X, Send } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasPrompted, setHasPrompted] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasPrompted(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const url = getWhatsAppLink(customMsg || "Olá Master Prime! Gostaria de agendar meu carro!");
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Mini notification popup bubble (shown after 4s) */}
      {hasPrompted && !isOpen && (
        <div className="mb-3 bg-[#0d1422] border border-[#0070F3]/60 p-3.5 rounded-2xl shadow-2xl max-w-xs text-xs text-slate-200 animate-in fade-in slide-in-from-bottom-2 duration-300 relative">
          <button
            onClick={() => setHasPrompted(false)}
            className="absolute top-1.5 right-1.5 text-slate-400 hover:text-white p-1"
          >
            <X className="w-3 h-3" />
          </button>
          <div className="flex items-center gap-2 mb-1.5 font-bold text-white">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>Master Prime Atendimento</span>
          </div>
          <p className="text-slate-300 text-[11px] leading-snug">
            Olá! 👋 Deseja consultar disponibilidade para seu veículo hoje em Jacobina?
          </p>
          <button
            onClick={() => setIsOpen(true)}
            className="mt-2 text-[11px] font-bold text-[#00D4FF] hover:underline"
          >
            Iniciar atendimento →
          </button>
        </div>
      )}

      {/* Expanded Quick Chat Box */}
      {isOpen && (
        <div className="mb-3 bg-[#0b101a] border border-[#0070F3]/70 rounded-2xl shadow-2xl w-80 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          <div className="bg-[#0e1626] p-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src={COMPANY_INFO.logoUrl}
                alt="Master Prime"
                className="w-8 h-8 object-contain"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="text-xs font-bold text-white uppercase font-tech">
                  Master Prime Jacobina
                </h4>
                <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Online agora no WhatsApp
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 bg-[#06090e]">
            <div className="bg-[#121a2c] p-3 rounded-xl border border-slate-800 text-xs text-slate-200">
              <p className="font-semibold text-white mb-1">Bem-vindo à Master Prime! 🚗✨</p>
              <p className="text-[11px] text-slate-300">
                Nosso especialista está pronto para avaliar seu veículo e indicar o melhor tratamento.
              </p>
            </div>

            <form onSubmit={handleSend} className="space-y-2">
              <input
                type="text"
                placeholder="Ex: Quero polimento para meu Onix"
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                className="w-full bg-[#0b101a] border border-slate-800 focus:border-[#0070F3] rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full bg-[#0070F3] hover:bg-[#005ce6] text-white font-bold text-xs py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-[#0070F3]/30 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Conversar no WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Main Floating WhatsApp Pulse Button */}
      <button
        id="floating-whatsapp-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="relative group p-4 bg-gradient-to-tr from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white rounded-full shadow-2xl shadow-emerald-950/80 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer border-2 border-white/20"
        aria-label="Falar no WhatsApp"
      >
        <MessageSquare className="w-7 h-7 text-white" />
        
        {/* Pulsing ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-400 opacity-40 animate-ping -z-10"></span>
      </button>

    </div>
  );
};
