import React, { useState } from 'react';
import { FAQS, getWhatsAppLink } from '../data/content';
import { HelpCircle, ChevronDown, MessageSquare } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-[#07090e] relative overflow-hidden border-t border-slate-800/80">
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 bg-[#0c1424] border border-[#0070F3]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#00D4FF] uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            Tire Suas Dúvidas
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            PERGUNTAS FREQUENTES <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] via-[#00A3FF] to-[#00D4FF] glow-blue-text">
              SOBRE NOSSOS SERVIÇOS
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Esclareça os detalhes técnicos sobre durabilidade, procedimentos e cuidados especiais.
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#0b101a] border border-slate-800 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#0e1626]/80 transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold text-white leading-snug">
                    {faq.question}
                  </span>
                  <div className={`p-1.5 rounded-lg bg-slate-900 text-[#0070F3] transition-transform duration-200 shrink-0 ${
                    isOpen ? 'rotate-180 bg-[#0070F3] text-white' : ''
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 bg-[#070a10]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom prompt */}
        <div className="mt-12 text-center bg-[#0b101b] border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-sm font-bold text-white">Ficou com alguma dúvida específica?</h4>
            <p className="text-xs text-slate-400 mt-0.5">Nossa equipe técnica atende prontamente no WhatsApp.</p>
          </div>
          <a
            href={getWhatsAppLink("Olá! Tenho uma dúvida sobre os serviços da Master Prime.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0070F3] hover:bg-[#005ce6] text-white text-xs font-bold px-5 py-3 rounded-xl shadow-md shadow-[#0070F3]/30 transition-all hover:scale-105 shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Tirar Dúvidas no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
