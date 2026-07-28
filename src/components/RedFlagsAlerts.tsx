import React from 'react';
import { ShieldAlert, PhoneCall, AlertOctagon, Baby, UserCheck, HeartHandshake } from 'lucide-react';
import { RED_FLAGS_LIST } from '../data/postpartumData';

export const RedFlagsAlerts: React.FC = () => {
  return (
    <section id="sinais-alerta" className="py-16 bg-gradient-to-b from-stone-50 via-rose-50/60 to-stone-50 border-y border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100 text-rose-900 text-xs font-bold border border-rose-200">
            <ShieldAlert className="w-4 h-4 text-rose-600" />
            <span>Segurança Médica em Primeiro Lugar</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 font-display">
            Sinais de Alerta: Quando Procurar Atendimento Médico Imediato
          </h2>
          <p className="text-base text-stone-600">
            Alguns sintomas exigem avaliação presencial rápida em pronto-socorro obstétrico ou pediátrico. Mantenha estas informações sempre à mão.
          </p>
        </div>

        {/* Grid for Baby and Mother Red Flags */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {RED_FLAGS_LIST.map((flagGroup, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-rose-200 shadow-xl space-y-6 relative overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 w-full h-2 bg-rose-500" />

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                  {flagGroup.target === 'Bebê' ? <Baby className="w-6 h-6" /> : <UserCheck className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-stone-900">Sinais no {flagGroup.target}</h3>
                  <p className="text-xs text-rose-700 font-semibold">Atenção Médica Urgente</p>
                </div>
              </div>

              <ul className="space-y-3">
                {flagGroup.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-3 text-xs sm:text-sm text-stone-800 bg-rose-50/50 p-3 rounded-2xl border border-rose-100">
                    <AlertOctagon className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Emergency Contacts Banner */}
        <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <h3 className="text-lg sm:text-xl font-bold flex items-center justify-center lg:justify-start gap-2 text-rose-400">
              <PhoneCall className="w-5 h-5" /> Telefones Úteis & Emergência Nacional
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 max-w-xl">
              Em caso de emergência com o bebê ou com a mãe, entre em contato imediatamente com o serviço público de saúde ou suporte emocional gratuito.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 w-full lg:w-auto">
            <a
              href="tel:192"
              className="px-5 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md active:scale-95"
            >
              <PhoneCall className="w-4 h-4" /> SAMU 192
            </a>
            <a
              href="tel:188"
              className="px-5 py-3 rounded-2xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border border-stone-700"
            >
              <HeartHandshake className="w-4 h-4 text-rose-400" /> Apoio Emocional CVV 188
            </a>
            <a
              href="tel:08000217000"
              className="px-5 py-3 rounded-2xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold text-xs sm:text-sm flex items-center gap-2 transition-all border border-stone-700"
            >
              Disk Amamentação 0800
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
