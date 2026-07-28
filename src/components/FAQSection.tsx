import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { FAQS } from '../data/postpartumData';

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-16 bg-white border-t border-stone-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="text-center mb-10 space-y-3">
          <span className="px-3 py-1 rounded-full bg-stone-100 text-stone-700 text-xs font-semibold">
            Esclarecimentos Frequentes
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 font-display">
            Perguntas Frequentes sobre a AcolheMãe
          </h2>
          <p className="text-sm text-stone-600">
            Saiba mais sobre como nosso assistente virtual com IA médica auxilia as recém-mães.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="border border-stone-200 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-4 sm:p-5 text-left font-bold text-stone-800 hover:text-rose-600 bg-stone-50/50 hover:bg-stone-50 flex items-center justify-between gap-4 transition-colors cursor-pointer text-sm sm:text-base"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-rose-500 shrink-0" />
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-stone-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-stone-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="p-4 sm:p-5 bg-white text-stone-600 text-xs sm:text-sm leading-relaxed border-t border-stone-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
