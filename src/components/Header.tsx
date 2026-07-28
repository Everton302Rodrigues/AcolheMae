import React, { useState } from 'react';
import { Heart, MessageSquare, ShieldAlert, BookOpen, Calendar, HelpCircle, PhoneCall, Menu, X, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenChat: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenChat }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-stone-50/90 backdrop-blur-md border-b border-rose-100/60 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-400 to-amber-500 flex items-center justify-center text-white shadow-md shadow-rose-200 transition-transform group-hover:scale-105">
            <Heart className="w-5 h-5 fill-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-xl text-stone-900 tracking-tight font-display">AcolheMãe</span>
              <span className="px-2 py-0.5 text-[10px] font-medium bg-rose-100 text-rose-700 rounded-full flex items-center gap-1 border border-rose-200">
                <Sparkles className="w-2.5 h-2.5" /> IA Médica
              </span>
            </div>
            <p className="text-xs text-stone-500 font-medium hidden sm:block">Apoio contínuo no Puerpério</p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
          <a href="#chat" className="hover:text-rose-600 transition-colors flex items-center gap-1.5 py-1">
            <MessageSquare className="w-4 h-4 text-rose-500" /> Chat Assistente
          </a>
          <a href="#guia" className="hover:text-rose-600 transition-colors flex items-center gap-1.5 py-1">
            <BookOpen className="w-4 h-4 text-amber-500" /> Guia de Cuidados
          </a>
          <a href="#sinais-alerta" className="hover:text-rose-600 transition-colors flex items-center gap-1.5 py-1">
            <ShieldAlert className="w-4 h-4 text-rose-500" /> Sinais de Alerta
          </a>
          <a href="#diario" className="hover:text-rose-600 transition-colors flex items-center gap-1.5 py-1">
            <Calendar className="w-4 h-4 text-teal-600" /> Diário
          </a>
          <a href="#faq" className="hover:text-rose-600 transition-colors flex items-center gap-1.5 py-1">
            <HelpCircle className="w-4 h-4 text-stone-400" /> Dúvidas
          </a>
        </nav>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <a 
            href="tel:192" 
            className="px-3 py-2 rounded-xl text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 hover:bg-rose-100 transition-colors flex items-center gap-1.5"
            title="Emergência SAMU"
          >
            <PhoneCall className="w-3.5 h-3.5" /> SAMU 192
          </a>
          <button
            onClick={onOpenChat}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 shadow-md shadow-rose-200 transition-all flex items-center gap-2 cursor-pointer active:scale-98"
          >
            <MessageSquare className="w-4 h-4" />
            Tirar Dúvida Agora
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-stone-600 hover:bg-stone-100 rounded-xl transition-colors"
          aria-label="Abrir menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-stone-50 border-b border-stone-200 px-4 pt-2 pb-6 space-y-3">
          <a
            href="#chat"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 py-2 text-stone-700 font-medium"
          >
            <MessageSquare className="w-4 h-4 text-rose-500" /> Chat Assistente
          </a>
          <a
            href="#guia"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 py-2 text-stone-700 font-medium"
          >
            <BookOpen className="w-4 h-4 text-amber-500" /> Guia de Cuidados
          </a>
          <a
            href="#sinais-alerta"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 py-2 text-stone-700 font-medium text-rose-700"
          >
            <ShieldAlert className="w-4 h-4 text-rose-600" /> Sinais de Alerta Médicos
          </a>
          <a
            href="#diario"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 py-2 text-stone-700 font-medium"
          >
            <Calendar className="w-4 h-4 text-teal-600" /> Diário do Bebê & Mãe
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 py-2 text-stone-700 font-medium"
          >
            <HelpCircle className="w-4 h-4 text-stone-400" /> Perguntas Frequentes
          </a>
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenChat();
              }}
              className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-rose-600 flex items-center justify-center gap-2 shadow-md"
            >
              <MessageSquare className="w-4 h-4" /> Iniciar Chat com IA
            </button>
            <a
              href="tel:192"
              className="w-full py-2.5 rounded-xl text-xs font-semibold text-center text-rose-700 bg-rose-50 border border-rose-200 flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-3.5 h-3.5" /> Emergência SAMU 192
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
