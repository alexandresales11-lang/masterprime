import React, { useState } from 'react';
import { SERVICES, getWhatsAppLink } from '../data/content';
import { ServiceItem } from '../types';
import { 
  Droplets, Wind, SunMedium, Flame, Armchair, Cpu, 
  ShieldAlert, Layers, Sparkles, Clock, CheckCircle2, 
  ArrowRight, MessageSquare, ShieldCheck, X, Zap 
} from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Droplets': return <Droplets className="w-6 h-6 text-[#0070F3]" />;
      case 'Wind': return <Wind className="w-6 h-6 text-[#00D4FF]" />;
      case 'SunMedium': return <SunMedium className="w-6 h-6 text-amber-400" />;
      case 'Flame': return <Flame className="w-6 h-6 text-orange-500" />;
      case 'Armchair': return <Armchair className="w-6 h-6 text-blue-400" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-cyan-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6 text-[#0070F3]" />;
      case 'Layers': return <Layers className="w-6 h-6 text-blue-300" />;
      case 'Sparkle': return <Sparkles className="w-6 h-6 text-yellow-400" />;
      default: return <Sparkles className="w-6 h-6 text-[#0070F3]" />;
    }
  };

  const categories = [
    { id: 'todos', label: 'Todos os Serviços' },
    { id: 'lavagem', label: 'Lavagem & Detalhes' },
    { id: 'pintura', label: 'Pintura & Vitrificação' },
    { id: 'interior', label: 'Interior & Couro' },
    { id: 'restauracao', label: 'Restauração & Motor' },
  ];

  const filteredServices = activeCategory === 'todos'
    ? SERVICES
    : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section id="servicos" className="py-24 bg-[#090d15] relative overflow-hidden border-t border-slate-800/70">
      
      {/* Glow Effects */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-radial-blue opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-radial-blue opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 bg-[#0c1424] border border-[#0070F3]/30 px-4 py-1.5 rounded-full text-xs font-bold text-[#00D4FF] uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            Catálogo Completo de Tratamentos
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            CUIDADOS DE ALTA PRECISÃO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] via-[#00A3FF] to-[#00D4FF] glow-blue-text">
              PARA CADA DETALHE
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Procedimentos técnicos desenvolvidos com insumos homologados para valorizar e proteger seu patrimônio.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#0070F3] text-white shadow-lg shadow-[#0070F3]/30 scale-105'
                  : 'bg-[#0b101b] text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 9 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group bg-[#0b101a] hover:bg-[#0f1726] border border-slate-800 hover:border-[#0070F3]/60 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#0070F3]/20 flex flex-col justify-between"
            >
              <div className="space-y-4">
                
                {/* Header with Icon, Duration & Badge */}
                <div className="flex items-start justify-between gap-3">
                  <div className="p-3 bg-[#06090e] border border-slate-800 rounded-xl group-hover:border-[#0070F3] group-hover:shadow-[0_0_15px_rgba(0,112,243,0.3)] transition-all">
                    {getServiceIcon(service.iconName)}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {service.badge && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-300 bg-blue-950/80 border border-blue-800/80 px-2.5 py-0.5 rounded-full">
                        {service.badge}
                      </span>
                    )}
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-500" />
                      {service.duration}
                    </span>
                  </div>
                </div>

                {/* Title and Short Description */}
                <div>
                  <h3 className="text-lg font-bold text-white uppercase font-tech tracking-wide group-hover:text-[#00D4FF] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Checklist of highlights */}
                <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                  {service.highlights.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0070F3] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{item}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-4 border-t border-slate-800/60 flex items-center gap-2">
                <button
                  onClick={() => setSelectedService(service)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-800 transition-colors"
                >
                  Ver Detalhes
                </button>
                <a
                  href={getWhatsAppLink(`Olá Master Prime! Gostaria de agendar o serviço de ${service.title} para meu veículo.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#0070F3] hover:bg-[#005ce6] text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-md shadow-[#0070F3]/30 transition-all hover:scale-105"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Orçar</span>
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Special Combo Packages Banner */}
        <div className="mt-16 bg-[#0c121e] border border-[#0070F3]/40 rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-radial-blue opacity-50 pointer-events-none" />
          
          <div className="relative z-10 max-w-4xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <span className="text-[11px] font-bold text-[#00D4FF] uppercase tracking-wider bg-blue-950/80 border border-blue-800 px-3 py-1 rounded-full">
                Combos Exclusivos Master Prime
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase font-heading">
                Economize com Pacotes Integrados de Estética
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Agrupe os tratamentos e garanta a transformação completa com condições e descontos especiais.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              
              <div className="bg-[#080d16] border border-slate-800 hover:border-[#0070F3]/50 p-5 rounded-2xl space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#0070F3] uppercase">Combo Essencial</div>
                  <h4 className="text-sm font-bold text-white">Lavagem Detalhada + Higienização Ar + Hidratação Couro</h4>
                  <p className="text-[11px] text-slate-400">Ideal para manutenção mensal e conforto para a família.</p>
                </div>
                <a
                  href={getWhatsAppLink("Olá! Gostaria de orçar o Combo Essencial (Lavagem + Ar + Couro) na Master Prime.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center text-xs font-bold text-[#00D4FF] hover:underline pt-2"
                >
                  Consultar Valor no WhatsApp →
                </a>
              </div>

              <div className="bg-[#080d16] border border-[#0070F3]/60 p-5 rounded-2xl space-y-3 flex flex-col justify-between shadow-lg shadow-[#0070F3]/10 relative">
                <span className="absolute -top-2.5 right-4 bg-[#0070F3] text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-full">
                  Mais Popular
                </span>
                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#00D4FF] uppercase">Combo Revitalização Total</div>
                  <h4 className="text-sm font-bold text-white">Polimento Técnico + Faróis + Motor + Limpeza Detalhada</h4>
                  <p className="text-[11px] text-slate-400">Renovação completa do visual externo e cofre do motor.</p>
                </div>
                <a
                  href={getWhatsAppLink("Olá! Gostaria de orçar o Combo Revitalização Total (Polimento + Faróis + Motor) na Master Prime.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center text-xs font-bold text-white bg-[#0070F3] hover:bg-[#005ce6] py-2 rounded-lg transition-colors"
                >
                  Garantir Combo VIP →
                </a>
              </div>

              <div className="bg-[#080d16] border border-slate-800 hover:border-[#0070F3]/50 p-5 rounded-2xl space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="text-xs font-bold text-emerald-400 uppercase">Combo Proteção Extrema</div>
                  <h4 className="text-sm font-bold text-white">Vitrificação 9H Ceramic Coating + Interior Completo</h4>
                  <p className="text-[11px] text-slate-400">Proteção de até 3 anos contra raios UV, fezes e sujeira.</p>
                </div>
                <a
                  href={getWhatsAppLink("Olá! Gostaria de orçar o Combo Proteção Extrema (Vitrificação 9H + Interior) na Master Prime.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center text-xs font-bold text-[#00D4FF] hover:underline pt-2"
                >
                  Consultar Valor no WhatsApp →
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Deep Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0b101b] border border-[#0070F3]/50 rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-900 rounded-lg border border-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#06090e] border border-[#0070F3]/60 rounded-xl">
                {getServiceIcon(selectedService.iconName)}
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-[#00D4FF] tracking-wider">
                  Tratamento Especializado
                </span>
                <h3 className="text-xl font-bold text-white uppercase font-heading">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Como Funciona o Procedimento:
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-[#06090e] p-4 rounded-xl border border-slate-800">
                {selectedService.fullDesc}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Destaques & Benefícios Técnicos:
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {selectedService.highlights.map((h, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-blue-950/40 border border-blue-900/60 text-xs text-blue-200">
              <span className="font-bold text-[#00D4FF]">Recomendado para: </span>
              {selectedService.recommendedFor}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setSelectedService(null)}
                className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold border border-slate-800"
              >
                Fechar
              </button>
              <a
                href={getWhatsAppLink(`Olá Master Prime! Gostaria de agendar o serviço de ${selectedService.title} para o meu carro!`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0070F3] hover:bg-[#005ce6] text-white py-3 rounded-xl text-xs font-bold shadow-lg shadow-[#0070F3]/30"
              >
                <MessageSquare className="w-4 h-4" />
                Agendar Horário
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
