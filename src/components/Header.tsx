import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, getWhatsAppLink } from '../data/content';
import { Phone, MessageSquare, MapPin, Instagram, Menu, X, Clock, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenBookingModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBookingModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Início', href: '#hero' },
    { label: 'Diferenciais', href: '#pilares' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Antes & Depois', href: '#antes-depois' },
    { label: 'Simulador', href: '#simulador' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Localização', href: '#localizacao' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-[#030508] border-b border-[#1e293b]/60 text-xs text-slate-300 py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1.5 text-blue-400 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#0070F3]" />
              Jacobina - BA | Rua Duque de Caxias, 430 – Centro
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              Seg a Sáb: 07:30 às 18:00
            </span>
          </div>

          <div className="flex items-center space-x-5">
            <a 
              href={COMPANY_INFO.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1.5 text-slate-300 hover:text-pink-400 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-500" />
              @{COMPANY_INFO.instagram}
            </a>
            <div className="h-3 w-px bg-slate-700"></div>
            <a 
              href={getWhatsAppLink()} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1.5 text-emerald-400 font-semibold hover:text-emerald-300 transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              WhatsApp: {COMPANY_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        id="main-header"
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#07090e]/95 backdrop-blur-md border-b border-[#0070F3]/25 shadow-lg shadow-black/50 py-3'
            : 'bg-[#07090e]/80 backdrop-blur-sm border-b border-white/5 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-3 group focus:outline-none">
            <div className="relative">
              <img
                src={COMPANY_INFO.logoUrl}
                alt="Master Prime Estética Automotiva"
                className="h-11 sm:h-13 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -inset-1 bg-[#0070F3]/20 rounded-full blur-md -z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="hidden sm:block">
              <span className="block font-tech text-lg font-bold tracking-widest text-white leading-none">
                MASTER <span className="text-[#0070F3]">PRIME</span>
              </span>
              <span className="block text-[9px] uppercase tracking-[0.25em] text-slate-400 font-medium">
                Estética Automotiva
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-3 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-3">
            <a
              id="header-whatsapp-cta"
              href={getWhatsAppLink("Olá! Vi o site da Master Prime e quero agendar meu carro!")}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group inline-flex items-center gap-2 bg-gradient-to-r from-[#0066FF] to-[#0052CC] hover:from-[#0070F3] hover:to-[#005ce6] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl shadow-md shadow-[#0070F3]/25 transition-all duration-300 hover:shadow-lg hover:shadow-[#0070F3]/40 hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span className="whitespace-nowrap">Agendar no WhatsApp</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 lg:hidden text-slate-300 hover:text-white bg-slate-900 border border-slate-800 rounded-lg focus:outline-none"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0a0e17] border-b border-slate-800 px-4 pt-3 pb-6 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block px-3 py-2.5 text-base font-medium text-slate-200 hover:text-[#0070F3] hover:bg-slate-800/60 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-slate-800/80 space-y-3">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#0070F3] text-white py-3 rounded-xl font-semibold shadow-lg shadow-[#0070F3]/30"
              >
                <MessageSquare className="w-4 h-4" />
                Falar com Atendimento (+55 74 98133-5940)
              </a>
              <div className="flex justify-between items-center text-xs text-slate-400 px-1 pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#0070F3]" />
                  Centro – Jacobina/BA
                </span>
                <span className="flex items-center gap-1">
                  <Instagram className="w-3.5 h-3.5 text-pink-500" />
                  @{COMPANY_INFO.instagram}
                </span>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
