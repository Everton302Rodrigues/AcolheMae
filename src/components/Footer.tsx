import React from 'react';
import { Heart, ShieldCheck, PhoneCall, HeartHandshake } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-[#6D6D6D] pt-10 pb-8 border-t border-[#F0EBE5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#F0EBE5]">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#E8A2A2] text-white flex items-center justify-center font-bold">
                <Heart className="w-4 h-4 fill-white" />
              </div>
              <span className="text-xl font-serif font-medium text-[#2D2D2D] tracking-tight">AcolheMãe</span>
            </div>
            <p className="text-xs text-[#7D7D7D] max-w-sm leading-relaxed">
              Plataforma de inteligência artificial humanizada para apoio contínuo a mães e recém-nascidos no puerpério. Orientações baseadas em evidências científicas e diretrizes médicas atualizadas.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-medium text-[#2D2D2D] uppercase tracking-wider">Navegação</h4>
            <ul className="space-y-2 text-xs text-[#7D7D7D]">
              <li><a href="#chat" className="hover:text-[#E8A2A2] transition-colors">Chat com IA Médica</a></li>
              <li><a href="#guia" className="hover:text-[#E8A2A2] transition-colors">Guia de Cuidados no Puerpério</a></li>
              <li><a href="#sinais-alerta" className="hover:text-[#E8A2A2] transition-colors">Sinais de Alerta Médico</a></li>
              <li><a href="#diario" className="hover:text-[#E8A2A2] transition-colors">Diário do Bebê e da Mãe</a></li>
              <li><a href="#faq" className="hover:text-[#E8A2A2] transition-colors">Perguntas Frequentes</a></li>
            </ul>
          </div>

          {/* Emergency Helplines */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-medium text-[#2D2D2D] uppercase tracking-wider">Telefones de Apoio Gratuito</h4>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-2xl bg-[#FCFBFA] border border-[#F0EBE5] flex items-center justify-between">
                <span className="font-medium text-[#2D2D2D]">SAMU (Urgência e Emergência)</span>
                <a href="tel:192" className="text-[#E8A2A2] font-semibold hover:underline">192</a>
              </div>
              <div className="p-2.5 rounded-2xl bg-[#FCFBFA] border border-[#F0EBE5] flex items-center justify-between">
                <span className="font-medium text-[#2D2D2D]">Disk Amamentação</span>
                <a href="tel:08000217000" className="text-[#2D2D2D] font-semibold hover:underline">0800 021 7000</a>
              </div>
              <div className="p-2.5 rounded-2xl bg-[#FCFBFA] border border-[#F0EBE5] flex items-center justify-between">
                <span className="font-medium text-[#2D2D2D]">CVV Apoio Emocional</span>
                <a href="tel:188" className="text-[#2D2D2D] font-semibold hover:underline">188</a>
              </div>
            </div>
          </div>

        </div>

        {/* Medical Disclaimer & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#9D9D9D]">
          <p className="max-w-3xl">
            <strong>AVISO MÉDICO IMPORTANTE:</strong> A AcolheMãe é uma ferramenta de triagem e informação complementar que utiliza o modelo Gemini da Google. As informações fornecidas não constituem diagnóstico médico, parecer prescritivo ou substituição da consulta presencial com obstetras, pediatras ou equipes de saúde.
          </p>
          <p className="shrink-0 uppercase tracking-widest text-[10px]">
            © {new Date().getFullYear()} AcolheMãe Saúde
          </p>
        </div>

      </div>
    </footer>
  );
};
