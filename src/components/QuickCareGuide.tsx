import React, { useState } from 'react';
import { Heart, Baby, Activity, Smile, AlertTriangle, CheckCircle2, MessageSquare, ChevronRight } from 'lucide-react';
import { CARE_GUIDE_ITEMS } from '../data/postpartumData';

interface QuickCareGuideProps {
  onAskGuideTopic: (topicTitle: string) => void;
}

export const QuickCareGuide: React.FC<QuickCareGuideProps> = ({ onAskGuideTopic }) => {
  const [activeTab, setActiveTab] = useState<'amamentacao' | 'bebe' | 'mae' | 'mental'>('amamentacao');

  const filteredGuide = CARE_GUIDE_ITEMS.find((item) => item.category === activeTab);

  return (
    <section id="guia" className="py-16 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title & Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold">
            Guia Rápido de Saúde & Puerpério
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 font-display">
            Orientações Médicas para o Dia a Dia
          </h2>
          <p className="text-base text-stone-600">
            Principais diretrizes da Sociedade Brasileira de Pediatria e Ministério da Saúde organizadas para rápida consulta.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 rounded-2xl bg-white border border-stone-200 shadow-2xs gap-1 max-w-full overflow-x-auto">
            <button
              onClick={() => setActiveTab('amamentacao')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'amamentacao'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
              }`}
            >
              <Heart className="w-4 h-4" /> Amamentação
            </button>
            <button
              onClick={() => setActiveTab('bebe')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'bebe'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
              }`}
            >
              <Baby className="w-4 h-4" /> Recém-Nascido
            </button>
            <button
              onClick={() => setActiveTab('mae')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'mae'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
              }`}
            >
              <Activity className="w-4 h-4" /> Saúde da Mãe
            </button>
            <button
              onClick={() => setActiveTab('mental')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'mental'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
              }`}
            >
              <Smile className="w-4 h-4" /> Saúde Mental
            </button>
          </div>
        </div>

        {/* Tab Content Card */}
        {filteredGuide && (
          <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-lg max-w-4xl mx-auto space-y-8">
            {/* Guide Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-100">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-stone-900">{filteredGuide.title}</h3>
                <p className="text-sm text-stone-600 mt-1 leading-relaxed">{filteredGuide.summary}</p>
              </div>
              <button
                onClick={() => onAskGuideTopic(`Me dê mais detalhes sobre: ${filteredGuide.title}`)}
                className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold flex items-center gap-2 shrink-0 cursor-pointer shadow-2xs self-start sm:self-auto"
              >
                <MessageSquare className="w-4 h-4 text-rose-400" />
                Perguntar à IA sobre isto
              </button>
            </div>

            {/* Grid of Tips and Red Flags */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Essential Tips */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Dicas Práticas & Cuidados Recomendados</span>
                </div>
                <ul className="space-y-3">
                  {filteredGuide.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-2xl border border-stone-100">
                      <ChevronRight className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Warning Signs */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
                  <AlertTriangle className="w-5 h-5 text-rose-600" />
                  <span>Fique de Olho (Sinais de Atenção)</span>
                </div>
                <ul className="space-y-3">
                  {filteredGuide.warningSigns.map((warning, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-rose-900 leading-relaxed bg-rose-50/80 p-3 rounded-2xl border border-rose-200">
                      <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>{warning}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
