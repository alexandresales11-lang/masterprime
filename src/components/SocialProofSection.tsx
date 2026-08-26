import React, { useState, useEffect } from 'react';
import { DIRECT_MESSAGES_PROOFS, AUDIO_REVIEWS, GOOGLE_REVIEWS, COMPANY_INFO, getWhatsAppLink } from '../data/content';
import { MessageSquare, Instagram, Star, Play, Pause, Volume2, CheckCheck, ShieldCheck, Heart, Share2, ThumbsUp, Sparkles, UserCheck } from 'lucide-react';

export const SocialProofSection: React.FC = () => {
  const [activePlatformTab, setActivePlatformTab] = useState<'whatsapp' | 'instagram'>('whatsapp');
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [audioProgress, setAudioProgress] = useState<Record<string, number>>({});

  // Simulated audio playback progress
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (playingAudioId) {
      interval = setInterval(() => {
        setAudioProgress(prev => {
          const current = prev[playingAudioId] || 0;
          if (current >= 100) {
            setPlayingAudioId(null);
            return { ...prev, [playingAudioId]: 0 };
          }
          return { ...prev, [playingAudioId]: current + 5 };
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [playingAudioId]);

  const toggleAudio = (id: string) => {
    if (playingAudioId === id) {
      setPlayingAudioId(null);
    } else {
      setPlayingAudioId(id);
    }
  };

  const filteredDMs = DIRECT_MESSAGES_PROOFS.filter(dm => dm.platform === activePlatformTab);

  return (
    <section id="depoimentos" className="py-24 bg-[#090d15] relative overflow-hidden border-t border-slate-800/80">
      
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-radial-blue opacity-35 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-[#0c1424] border border-[#0070F3]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#00D4FF] uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-[#00D4FF]" />
            Prova Social & Experiências Reais
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            QUEM CONFIA NO PADRÃO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] via-[#00A3FF] to-[#00D4FF] glow-blue-text">
              MASTER PRIME RECOMENDA
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Prints de conversas no WhatsApp e Direct, áudios de clientes satisfeitos e avaliações 5 estrelas em Jacobina e região.
          </p>
        </div>

        {/* 1. AUDIO TESTIMONIALS PLAYER (Multi-Audio Showcase) */}
        <div className="mb-20 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-[11px] font-bold text-[#00D4FF] uppercase tracking-wider font-tech flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-[#0070F3]" />
                Depoimentos em Áudio
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white uppercase font-heading">
                Ouça o que os proprietários dizem
              </h3>
            </div>
            <span className="text-xs text-slate-400">
              Toque no play para escutar o relato do cliente
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AUDIO_REVIEWS.map((audio) => {
              const isPlaying = playingAudioId === audio.id;
              const progress = audioProgress[audio.id] || 0;

              return (
                <div
                  key={audio.id}
                  className={`bg-[#0b101a] border rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between space-y-4 ${
                    isPlaying 
                      ? 'border-[#0070F3] shadow-lg shadow-[#0070F3]/25 bg-[#0e1626]' 
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {/* Top Client Bio */}
                  <div className="flex items-center gap-3">
                    <img
                      src={audio.clientAvatar}
                      alt={audio.clientName}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#0070F3]/60"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                        {audio.clientName}
                        <ShieldCheck className="w-3.5 h-3.5 text-[#00D4FF]" />
                      </h4>
                      <p className="text-xs text-slate-400 font-medium">
                        {audio.vehicle}
                      </p>
                    </div>
                  </div>

                  {/* Service tag */}
                  <div className="text-[10px] font-bold uppercase text-[#00D4FF] bg-blue-950/60 border border-blue-900 px-2.5 py-1 rounded-md">
                    {audio.highlight}
                  </div>

                  {/* Audio Player Control Bar */}
                  <div className="bg-[#06090e] border border-slate-800 rounded-xl p-3.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => toggleAudio(audio.id)}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                          isPlaying
                            ? 'bg-[#0070F3] text-white shadow-md shadow-[#0070F3]/50 scale-105'
                            : 'bg-slate-800 hover:bg-[#0070F3] text-slate-200 hover:text-white'
                        }`}
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                      </button>

                      {/* Sound Waveform Animation */}
                      <div className="flex-1 mx-3 flex items-center justify-center gap-1 h-8">
                        {[40, 70, 30, 90, 50, 80, 45, 95, 60, 35, 75, 55, 85, 40].map((h, i) => (
                          <span
                            key={i}
                            className={`w-1 rounded-full transition-all duration-200 ${
                              isPlaying 
                                ? 'bg-[#00D4FF] animate-pulse' 
                                : 'bg-slate-700'
                            }`}
                            style={{
                              height: isPlaying ? `${Math.max(20, (h * (0.5 + Math.random() * 0.5)))}%` : `${h * 0.4}%`,
                              animationDelay: `${i * 0.1}s`
                            }}
                          />
                        ))}
                      </div>

                      <span className="text-[11px] font-mono text-slate-400">
                        {isPlaying ? `${Math.floor((progress / 100) * 35)}s` : audio.audioDuration}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                      <div 
                        className="bg-[#0070F3] h-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Transcript quote */}
                  <p className="text-xs text-slate-300 italic leading-relaxed bg-[#070b12] p-3 rounded-lg border border-slate-800/80">
                    {audio.transcript}
                  </p>

                  <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] text-emerald-400 font-semibold">Cliente Verificado</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. CHAT PRINTS & DIRECT MESSAGES MOCKUPS (WhatsApp & Instagram) */}
        <div className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-8">
            <div>
              <span className="text-[11px] font-bold text-[#00D4FF] uppercase tracking-wider font-tech flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-[#0070F3]" />
                Mensagens & Prints Reais
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white uppercase font-heading">
                Reações dos Clientes no Direct e WhatsApp
              </h3>
            </div>

            {/* Platform Toggle */}
            <div className="flex items-center gap-2 bg-[#06090e] p-1.5 rounded-xl border border-slate-800">
              <button
                onClick={() => setActivePlatformTab('whatsapp')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activePlatformTab === 'whatsapp'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                WhatsApp ({DIRECT_MESSAGES_PROOFS.filter(d => d.platform === 'whatsapp').length})
              </button>
              <button
                onClick={() => setActivePlatformTab('instagram')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activePlatformTab === 'instagram'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Instagram className="w-3.5 h-3.5" />
                Direct Instagram ({DIRECT_MESSAGES_PROOFS.filter(d => d.platform === 'instagram').length})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDMs.map((dm) => (
              <div
                key={dm.id}
                className="bg-[#0b101a] border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between"
              >
                {/* Chat Header */}
                <div className={`px-4 py-3 flex items-center justify-between ${
                  dm.platform === 'whatsapp' ? 'bg-[#0b141a] border-b border-emerald-900/40' : 'bg-[#120e17] border-b border-pink-900/40'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <img
                      src={dm.avatarUrl}
                      alt={dm.author}
                      className="w-9 h-9 rounded-full object-cover border border-slate-700"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white leading-tight">{dm.author}</h4>
                      <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        Online {dm.time}
                      </p>
                    </div>
                  </div>

                  {dm.platform === 'whatsapp' ? (
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded">WhatsApp</span>
                  ) : (
                    <span className="text-[10px] font-bold text-pink-400 bg-pink-950 px-2 py-0.5 rounded">Instagram</span>
                  )}
                </div>

                {/* Chat Messages Body */}
                <div className="p-4 space-y-3 bg-[#070a10] min-h-[220px] flex flex-col justify-end">
                  {dm.messages.map((msg, mIdx) => (
                    <div
                      key={mIdx}
                      className={`flex flex-col ${msg.sender === 'client' ? 'items-start' : 'items-end'}`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                          msg.sender === 'client'
                            ? 'bg-[#1f293d] text-slate-100 rounded-tl-sm border border-slate-700'
                            : dm.platform === 'whatsapp'
                            ? 'bg-[#005c4b] text-white rounded-tr-sm'
                            : 'bg-[#37244a] text-white rounded-tr-sm border border-pink-900/60'
                        }`}
                      >
                        <p>{msg.text}</p>
                        <div className="flex items-center justify-end gap-1 mt-1 text-[9px] text-slate-300/80">
                          <span>{msg.time}</span>
                          {msg.sender === 'masterprime' && <CheckCheck className="w-3 h-3 text-blue-300" />}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Verification Note */}
                <div className="p-3 bg-[#06090e] border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <CheckCheck className="w-3.5 h-3.5" />
                    Conversa Autêntica Verificada
                  </span>
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#00D4FF] hover:underline font-semibold"
                  >
                    Falar agora →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. GOOGLE 5-STAR REVIEWS GRID */}
        <div>
          <div className="text-center max-w-xl mx-auto space-y-2 mb-10">
            <div className="flex items-center justify-center gap-2">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-sm font-bold text-white">5.0 de 5.0 no Google</span>
            </div>
            <h3 className="text-xl font-bold text-white uppercase font-heading">
              Avaliações de Clientes em Jacobina
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GOOGLE_REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="bg-[#0b101a] border border-slate-800 hover:border-slate-700 p-5 rounded-2xl space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-500">{rev.date}</span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    "{rev.content}"
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80">
                  <div className="font-bold text-xs text-white">{rev.author}</div>
                  <div className="text-[10px] text-[#00D4FF]">{rev.vehicle} • {rev.serviceType}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Instagram Follow Callout */}
        <div className="mt-14 bg-gradient-to-r from-[#170c1d] via-[#101322] to-[#0c121e] border border-pink-500/30 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="p-3.5 bg-gradient-to-br from-purple-600 via-pink-600 to-amber-500 rounded-2xl text-white shadow-lg shadow-pink-500/20">
              <Instagram className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white uppercase font-heading">
                Acompanhe os Bastidores no Instagram
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                Vídeos diários de polimento, antes & depois e dicas de conservação automotiva no <strong>@{COMPANY_INFO.instagram}</strong>
              </p>
            </div>
          </div>

          <a
            href={COMPANY_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg transition-transform hover:scale-105"
          >
            Seguir @{COMPANY_INFO.instagram}
          </a>
        </div>

      </div>
    </section>
  );
};
