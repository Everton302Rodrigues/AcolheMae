import React from 'react';
import { Heart, Sparkles, ShieldCheck, CheckCircle2, MessageSquare, ArrowRight, Activity, Thermometer, Moon, Smile } from 'lucide-react';
import { PostpartumTopic } from '../types';
import { QUICK_TOPICS } from '../data/postpartumData';

interface HeroSectionProps {
  onSelectTopicPrompt: (prompt: string, category: string) => void;
  onOpenChat: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectTopicPrompt, onOpenChat }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-stone-50 via-rose-50/40 to-stone-50 pt-8 pb-16 md:pt-14 md:pb-20">
      {/* Background soft glow circles */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-rose-200/40 rounded-full blur-3xl" />
        <div className="absolute top-12 right-1/4 w-80 h-80 bg-amber-100/50 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100/80 border border-rose-200 text-rose-800 text-xs font-semibold shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-rose-600" />
              <span>Acolhimento Inteligente no Puerpério & Recém-Nascido</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight font-display">
              Você acabou de ter um bebê? <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-rose-500 to-amber-600">
                Tire todas as suas dúvidas 24h por dia.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-stone-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              O puerpério é repleto de descobertas e ansiedades. AcolheMãe é o seu assistente virtual especializado em amamentação, recuperação pós-parto, sinais de alerta e cuidados neonatais.
            </p>

            {/* Trust Bullet Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-stone-600 font-medium">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Diretrizes SBP & Min. da Saúde
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-rose-500" /> Triagem de Sinais de Alerta
              </span>
              <span className="flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-amber-500" /> Acolhimento Empático 24/7
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onOpenChat}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl text-sm font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-lg shadow-rose-200 hover:shadow-rose-300 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <MessageSquare className="w-5 h-5" />
                Conversar com o Assistente
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <a
                href="#guia"
                className="w-full sm:w-auto px-6 py-4 rounded-2xl text-sm font-semibold text-stone-700 bg-white border border-stone-200 hover:bg-stone-50 transition-colors text-center shadow-2xs"
              >
                Explorar Guia Médico
              </a>
            </div>
          </div>

          {/* Right Card / Interactive Preview */}
          <div className="lg:col-span-5">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-7 border border-rose-100 shadow-xl shadow-stone-200/50 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-stone-700 uppercase tracking-wider">Perguntas Mais Frequentes</span>
                </div>
                <span className="text-xs text-rose-600 font-semibold">Clique para testar</span>
              </div>

              {/* Sample Question Cards */}
              <div className="space-y-3">
                {QUICK_TOPICS.slice(0, 4).map((topic: PostpartumTopic) => (
                  <button
                    key={topic.id}
                    onClick={() => onSelectTopicPrompt(topic.prompt, topic.category)}
                    className="w-full text-left p-3.5 rounded-2xl bg-stone-50 hover:bg-rose-50/70 border border-stone-200/80 hover:border-rose-200 transition-all duration-200 group flex items-start gap-3 cursor-pointer"
                  >
                    <div className="w-8 h-8 rounded-xl bg-white border border-stone-200/60 flex items-center justify-center text-rose-500 shrink-0 group-hover:scale-105 transition-transform">
                      {topic.category === 'amamentacao' && <Heart className="w-4 h-4" />}
                      {topic.category === 'bebe' && <Moon className="w-4 h-4" />}
                      {topic.category === 'mae' && <Activity className="w-4 h-4" />}
                      {topic.category === 'saude-mental' && <Smile className="w-4 h-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-stone-800 group-hover:text-rose-700 transition-colors">
                        {topic.title}
                      </p>
                      <p className="text-[11px] text-stone-500 truncate mt-0.5">
                        "{topic.prompt}"
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200 text-[11px] text-amber-800 flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  O assistente detecta automaticamente <strong>sinais de emergência</strong> e indica quando procurar um hospital.
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
