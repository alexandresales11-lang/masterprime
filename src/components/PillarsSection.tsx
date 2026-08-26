import React from 'react';
import { FOUR_PILLARS, getWhatsAppLink } from '../data/content';
import { Car, Sparkles, ShieldCheck, UserCheck, CheckCircle2, ArrowRight, ShieldAlert, Award, Droplets, Zap } from 'lucide-react';

export const PillarsSection: React.FC = () => {
  const pillarDetails = [
    {
      id: 'lavagem-profissional',
      title: 'LAVAGEM PROFISSIONAL',
      subtitle: 'Técnicas avançadas e atenção aos mínimos detalhes',
      icon: <Car className="w-7 h-7 text-[#0070F3]" />,
      badge: 'Metodologia Master',
      points: [
        'Método de dois baldes com separadores de sujeira (Grit Guard)',
        'Snow Foam densa com pH balanceado que não agride o verniz',
        'Pincéis de cerdas naturais e ultra-macias para emblemas e grades',
        'Secagem técnica com toalhas de alta gramatura e ar filtrado'
      ]
    },
    {
      id: 'lavagem-impecavel',
      title: 'LAVAGEM IMPECÁVEL',
      subtitle: 'Resultado superior que valoriza e protege seu veículo',
      icon: <Sparkles className="w-7 h-7 text-[#00D4FF]" />,
      badge: 'Padrão Showroom',
      points: [
        'Brilho profundo sem micro-riscos (swirls) ou marcas de pano',
        'Caixas de rodas e rodas limpas por dentro e por fora',
        'Condicionamento acetinado nobre de plásticos e borrachas',
        'Preservação e valorização imediata do valor de revenda'
      ]
    },
    {
      id: 'produtos-profissionais',
      title: 'PRODUTOS PROFISSIONAIS',
      subtitle: 'Produtos de alta qualidade para máximo brilho e proteção',
      icon: <ShieldCheck className="w-7 h-7 text-[#0070F3]" />,
      badge: 'Química Nobre',
      points: [
        'Marcas líderes mundiais: Vonixx, Menzerna, CarPro e Koch Chemie',
        'Selantes cerâmicos e ceras de carnaúba pura brasileira',
        'Desengraxantes biodegradáveis seguros para sensores e eletrônica',
        'Oxi-sanitização por Ozônio com eliminação de 99,9% de ácaros'
      ]
    },
    {
      id: 'atendimento-especializado',
      title: 'ATENDIMENTO ESPECIALIZADO',
      subtitle: 'Cuidado exclusivo do início ao fim do serviço',
      icon: <UserCheck className="w-7 h-7 text-[#00D4FF]" />,
      badge: 'Experiência VIP',
      points: [
        'Check-in fotográfico detalhado e diagnóstico estético gratuito',
        'Atualização do andamento do serviço em tempo real via WhatsApp',
        'Pontualidade rigorosa no horário de entrega do veículo',
        'Consultoria de manutenção pós-serviço para durabilidade'
      ]
    }
  ];

  return (
    <section id="pilares" className="py-20 bg-[#090d15] relative overflow-hidden border-t border-b border-slate-800/80">
      {/* Background glow accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-radial-blue pointer-events-none opacity-40 -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-radial-blue pointer-events-none opacity-40 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-[#0c1422] border border-[#0070F3]/30 px-4 py-1.5 rounded-full text-xs font-bold text-[#00D4FF] uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            Por que escolher a Master Prime?
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            O PADRÃO ELEVADO DA <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] via-[#00A3FF] to-[#00D4FF] glow-blue-text">
              ESTÉTICA AUTOMOTIVA
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Esqueça lava-jatos convencionais que desgastam e riscam a lataria. Na Master Prime em Jacobina, cada etapa é executada com ciência, técnica e os melhores insumos do mundo.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillarDetails.map((pillar, index) => (
            <div
              key={pillar.id}
              className="group relative bg-[#0b101a] hover:bg-[#0f1726] border border-slate-800 hover:border-[#0070F3]/60 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#0070F3]/15 flex flex-col justify-between"
            >
              {/* Subtle top indicator bar */}
              <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-slate-800 to-transparent group-hover:via-[#0070F3] transition-all duration-300" />

              <div className="space-y-4">
                {/* Icon & Badge */}
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-[#06090e] border border-slate-700/80 rounded-xl group-hover:border-[#0070F3] group-hover:shadow-[0_0_20px_rgba(0,112,243,0.3)] transition-all">
                    {pillar.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-900/80 border border-slate-800 px-2.5 py-1 rounded-full group-hover:text-blue-400 group-hover:border-blue-900/60 transition-colors">
                    {pillar.badge}
                  </span>
                </div>

                {/* Titles */}
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white uppercase font-tech tracking-wider group-hover:text-[#00D4FF] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-snug">
                    {pillar.subtitle}
                  </p>
                </div>

                {/* Key Checklist Points */}
                <ul className="space-y-2 pt-2 border-t border-slate-800/80">
                  {pillar.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0070F3] shrink-0 mt-0.5" />
                      <span className="leading-snug">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom CTA on Card */}
              <div className="pt-6 mt-4 border-t border-slate-800/50">
                <a
                  href={getWhatsAppLink(`Olá! Gostaria de saber mais sobre o padrão de ${pillar.title} na Master Prime.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 group-hover:text-[#00D4FF] transition-colors"
                >
                  <span>Experimentar este padrão</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Guarantee Banner */}
        <div className="mt-12 bg-gradient-to-r from-[#0b1322] via-[#0f1b30] to-[#0b1322] border border-[#0070F3]/40 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-black/60">
          <div className="flex items-center gap-4">
            <div className="p-3.5 bg-[#0070F3]/20 border border-[#0070F3] rounded-2xl text-[#00D4FF] shrink-0 shadow-[0_0_25px_rgba(0,112,243,0.4)]">
              <Award className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white uppercase font-tech tracking-wide">
                Garantia de Satisfação Master Prime
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                Se você não ficar 100% satisfeito com o resultado e o brilho do seu veículo, refazemos o detalhamento imediatamente. Seu carro entregue em nível de perfeição.
              </p>
            </div>
          </div>

          <a
            href={getWhatsAppLink("Olá! Gostaria de conversar com o especialista da Master Prime.")}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap bg-[#0070F3] hover:bg-[#005ce6] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-[#0070F3]/30 transition-all hover:scale-105 shrink-0"
          >
            Falar com Especialista
          </a>
        </div>

      </div>
    </section>
  );
};
