import React, { useState } from 'react';
import { VEHICLE_TYPES, VEHICLE_CONDITIONS, SERVICES, COMPANY_INFO, getWhatsAppLink } from '../data/content';
import { Calculator, Check, Car, Sparkles, Clock, MessageSquare, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export const SimulatorSection: React.FC = () => {
  const [selectedVehicleType, setSelectedVehicleType] = useState(VEHICLE_TYPES[0].id);
  const [selectedCondition, setSelectedCondition] = useState(VEHICLE_CONDITIONS[0].id);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'lavagem-tecnica',
    'higienizacao-ar',
    'restauracao-farois'
  ]);
  const [clientName, setClientName] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [preferredDate, setPreferredDate] = useState('');

  const toggleService = (serviceId: string) => {
    if (selectedServices.includes(serviceId)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter(id => id !== serviceId));
      }
    } else {
      setSelectedServices([...selectedServices, serviceId]);
    }
  };

  const selectedVehicleObj = VEHICLE_TYPES.find(v => v.id === selectedVehicleType) || VEHICLE_TYPES[0];
  const selectedConditionObj = VEHICLE_CONDITIONS.find(c => c.id === selectedCondition) || VEHICLE_CONDITIONS[0];

  // Base approximate estimates
  const basePrices: Record<string, number> = {
    'lavagem-tecnica': 90,
    'higienizacao-ar': 110,
    'restauracao-farois': 140,
    'polimento': 380,
    'hidratacao-couro': 120,
    'limpeza-motor': 130,
    'vitrificacao-pintura': 750,
    'limpeza-teto': 150,
    'protecao-pintura': 160
  };

  const calculateEstimate = () => {
    const rawTotal = selectedServices.reduce((acc, sId) => acc + (basePrices[sId] || 100), 0);
    const calculated = rawTotal * selectedVehicleObj.multiplier * selectedConditionObj.multiplier;
    // Round to nearest 10
    return Math.round(calculated / 10) * 10;
  };

  const estimatedTotal = calculateEstimate();

  // Approximate time
  const estimatedHours = Math.max(2, Math.round(selectedServices.length * 1.2 * selectedVehicleObj.multiplier));

  const handleGenerateWhatsAppMessage = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    const chosenServiceNames = selectedServices
      .map(id => SERVICES.find(s => s.id === id)?.title)
      .filter(Boolean)
      .join('\n• ');

    const text = `*SOLICITAÇÃO DE ORÇAMENTO - MASTER PRIME ESTÉTICA AUTOMOTIVA*\n\n` +
      `👤 *Cliente:* ${clientName || 'Cliente do Site'}\n` +
      `🚗 *Veículo:* ${vehicleModel || selectedVehicleObj.name}\n` +
      `📐 *Porte:* ${selectedVehicleObj.name}\n` +
      `🔍 *Estado Atual:* ${selectedConditionObj.name}\n` +
      (preferredDate ? `📅 *Data de Preferência:* ${preferredDate}\n` : '') +
      `\n*Tratamentos Selecionados:*\n• ${chosenServiceNames}\n\n` +
      `⏱️ *Tempo Estimado:* ~${estimatedHours} horas\n` +
      `💰 *Estimativa Simulada:* a partir de R$ ${estimatedTotal}\n\n` +
      `Olá equipe Master Prime! Gostaria de confirmar a disponibilidade para meu veículo na unidade Centro Jacobina/BA!`;

    const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="simulador" className="py-24 bg-[#07090e] relative overflow-hidden border-t border-slate-800/80">
      
      {/* Visual background lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[600px] bg-radial-blue-center opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 bg-[#0c1424] border border-[#0070F3]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#00D4FF] uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            Ferramenta Interativa Exclusiva
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            SIMULADOR INTELIGENTE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] via-[#00A3FF] to-[#00D4FF] glow-blue-text">
              DE TRATAMENTO & ORÇAMENTO
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Monte a combinação perfeita para as necessidades do seu veículo e receba uma proposta personalizada instantaneamente no WhatsApp.
          </p>
        </div>

        {/* Simulator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Configuration Steps */}
          <div className="lg:col-span-7 space-y-8 bg-[#0b101b] border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            
            {/* Step 1: Porte do Veículo */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#0070F3] text-white flex items-center justify-center text-[10px] font-black">1</span>
                  Selecione o Porte do Veículo
                </label>
                <span className="text-[11px] text-[#00D4FF] font-medium">{selectedVehicleObj.examples}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {VEHICLE_TYPES.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedVehicleType(type.id)}
                    className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                      selectedVehicleType === type.id
                        ? 'bg-[#0070F3]/20 border-[#0070F3] shadow-[0_0_15px_rgba(0,112,243,0.3)] text-white'
                        : 'bg-[#06090e] border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-bold text-xs sm:text-sm text-white">{type.name}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{type.category}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Estado Atual do Carro */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#0070F3] text-white flex items-center justify-center text-[10px] font-black">2</span>
                Estado Atual do Veículo
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {VEHICLE_CONDITIONS.map((cond) => (
                  <button
                    key={cond.id}
                    type="button"
                    onClick={() => setSelectedCondition(cond.id)}
                    className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                      selectedCondition === cond.id
                        ? 'bg-[#0070F3]/20 border-[#0070F3] shadow-[0_0_15px_rgba(0,112,243,0.3)] text-white'
                        : 'bg-[#06090e] border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-bold text-xs text-white">{cond.name}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5 leading-snug">{cond.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Seleção de Tratamentos */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#0070F3] text-white flex items-center justify-center text-[10px] font-black">3</span>
                  Escolha os Tratamentos Desejados
                </label>
                <span className="text-[11px] text-slate-400">
                  {selectedServices.length} selecionado(s)
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SERVICES.map((service) => {
                  const isSelected = selectedServices.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => toggleService(service.id)}
                      className={`p-3 rounded-xl text-left border transition-all flex items-start justify-between gap-2 cursor-pointer ${
                        isSelected
                          ? 'bg-[#0070F3]/15 border-[#0070F3] text-white shadow-sm'
                          : 'bg-[#06090e] border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="font-semibold text-xs text-white leading-tight">
                          {service.title}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Tempo médio: {service.duration}
                        </div>
                      </div>

                      <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                        isSelected 
                          ? 'bg-[#0070F3] border-[#0070F3] text-white' 
                          : 'border-slate-700 bg-slate-900'
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Identificação do Veículo */}
            <div className="space-y-3 pt-2 border-t border-slate-800">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#0070F3] text-white flex items-center justify-center text-[10px] font-black">4</span>
                Seus Dados para o Orçamento VIP
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Seu Nome / Como prefere ser chamado"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="bg-[#06090e] border border-slate-800 focus:border-[#0070F3] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Modelo do Carro (Ex: BMW 320i, Onix, Hilux)"
                  value={vehicleModel}
                  onChange={(e) => setVehicleModel(e.target.value)}
                  className="bg-[#06090e] border border-slate-800 focus:border-[#0070F3] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Dia de preferência (Ex: Sexta-feira)"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="bg-[#06090e] border border-slate-800 focus:border-[#0070F3] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none"
                />
              </div>
            </div>

          </div>

          {/* Right Summary & Live Preview */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#0c1424] to-[#080d16] border border-[#0070F3]/40 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 sticky top-24">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#00D4FF]">
                  Proposta Estimada
                </span>
                <h3 className="text-xl font-bold text-white font-tech uppercase tracking-wide">
                  Resumo do Tratamento
                </h3>
              </div>
              <span className="bg-emerald-950/80 border border-emerald-700 text-emerald-300 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                Em Tempo Real
              </span>
            </div>

            {/* Selected specs */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-800/80">
                <span className="text-slate-400">Porte:</span>
                <span className="font-semibold text-white">{selectedVehicleObj.name}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800/80">
                <span className="text-slate-400">Condição Atual:</span>
                <span className="font-semibold text-white">{selectedConditionObj.name}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800/80">
                <span className="text-slate-400">Tempo de Execução:</span>
                <span className="font-semibold text-[#00D4FF] flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Aprox. {estimatedHours} horas
                </span>
              </div>
            </div>

            {/* List of services chosen */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Tratamentos Inclusos ({selectedServices.length}):
              </div>
              <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
                {selectedServices.map((sId) => {
                  const s = SERVICES.find(item => item.id === sId);
                  if (!s) return null;
                  return (
                    <div key={s.id} className="flex items-center gap-2 text-xs text-slate-200 bg-[#06090e] p-2 rounded-lg border border-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0070F3] shrink-0" />
                      <span className="truncate">{s.title}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Value display */}
            <div className="p-4 rounded-xl bg-[#06090e] border border-[#0070F3]/30 text-center space-y-1">
              <div className="text-[11px] text-slate-400 uppercase tracking-wider">
                Investimento Estimado a partir de
              </div>
              <div className="text-3xl sm:text-4xl font-black text-white font-tech">
                <span className="text-lg font-normal text-slate-400">R$ </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-blue-200">
                  {estimatedTotal}
                </span>
              </div>
              <p className="text-[10px] text-slate-500">
                *O valor exato pode variar após vistoria presencial gratuita na Master Prime Jacobina.
              </p>
            </div>

            {/* Big Action WhatsApp Button */}
            <button
              id="simulator-send-whatsapp-btn"
              type="button"
              onClick={handleGenerateWhatsAppMessage}
              className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#0066FF] via-[#0070F3] to-[#0052CC] hover:from-[#0070F3] hover:to-[#005ce6] text-white font-bold text-sm py-4 px-6 rounded-xl shadow-lg shadow-[#0070F3]/40 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 text-white" />
              <span>ENVIAR PROPOSTA NO WHATSAPP</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Resposta Rápida | Sem compromisso</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
