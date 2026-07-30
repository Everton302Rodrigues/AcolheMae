import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Droplets, Smile, Plus, Trash2, Heart, CheckCircle2 } from 'lucide-react';
import { FeedingLog, DiaperLog, MoodLog } from '../types';

export const PostpartumTracker: React.FC = () => {
  const [activeSubtab, setActiveSubtab] = useState<'mamadas' | 'fraldas' | 'hidratacao'>('mamadas');

  // Feeding logs state
  const [feedingLogs, setFeedingLogs] = useState<FeedingLog[]>(() => {
    const saved = localStorage.getItem('acolhe_feeding_logs');
    return saved ? JSON.parse(saved) : [
      { id: '1', timestamp: '08:30', type: 'peito-esquerdo', durationMinutes: 15, notes: 'Bebê mamou bem e dormiu' },
      { id: '2', timestamp: '11:15', type: 'peito-direito', durationMinutes: 20, notes: 'Livre demanda' },
    ];
  });

  // Diaper logs state
  const [diaperLogs, setDiaperLogs] = useState<DiaperLog[]>(() => {
    const saved = localStorage.getItem('acolhe_diaper_logs');
    return saved ? JSON.parse(saved) : [
      { id: '1', timestamp: '09:00', type: 'xixi', notes: 'Fralda bem pesada' },
      { id: '2', timestamp: '11:30', type: 'ambos', notes: 'Cocô amarelo granulo' },
    ];
  });

  // Hydration counter
  const [waterGlasses, setWaterGlasses] = useState<number>(() => {
    const saved = localStorage.getItem('acolhe_water_glasses');
    return saved ? parseInt(saved, 10) : 5;
  });

  // Mother mood
  const [currentMood, setCurrentMood] = useState<number>(() => {
    const saved = localStorage.getItem('acolhe_mother_mood');
    return saved ? parseInt(saved, 10) : 4;
  });

  // Form states
  const [feedingType, setFeedingType] = useState<'peito-esquerdo' | 'peito-direito' | 'ambos' | 'mamadeira'>('peito-esquerdo');
  const [feedingDuration, setFeedingDuration] = useState<number>(15);
  const [feedingNotes, setFeedingNotes] = useState<string>('');

  const [diaperType, setDiaperType] = useState<'xixi' | 'cocô' | 'ambos'>('xixi');
  const [diaperNotes, setDiaperNotes] = useState<string>('');

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('acolhe_feeding_logs', JSON.stringify(feedingLogs));
  }, [feedingLogs]);

  useEffect(() => {
    localStorage.setItem('acolhe_diaper_logs', JSON.stringify(diaperLogs));
  }, [diaperLogs]);

  useEffect(() => {
    localStorage.setItem('acolhe_water_glasses', waterGlasses.toString());
  }, [waterGlasses]);

  useEffect(() => {
    localStorage.setItem('acolhe_mother_mood', currentMood.toString());
  }, [currentMood]);

  const addFeedingLog = (e: React.FormEvent) => {
    e.preventDefault();
    const newLog: FeedingLog = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: feedingType,
      durationMinutes: feedingDuration,
      notes: feedingNotes,
    };
    setFeedingLogs([newLog, ...feedingLogs]);
    setFeedingNotes('');
  };

  const addDiaperLog = (e: React.FormEvent) => {
    e.preventDefault();
    const newLog: DiaperLog = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: diaperType === 'cocô' ? 'coco' : diaperType as any,
      notes: diaperNotes,
    };
    setDiaperLogs([newLog, ...diaperLogs]);
    setDiaperNotes('');
  };

  const removeFeedingLog = (id: string) => {
    setFeedingLogs(feedingLogs.filter((l) => l.id !== id));
  };

  const removeDiaperLog = (id: string) => {
    setDiaperLogs(diaperLogs.filter((l) => l.id !== id));
  };

  return (
    <section id="diario" className="py-16 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold">
            Organizador Prático Pós-Parto
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 font-display">
            Diário de Cuidados do Bebê & da Mãe
          </h2>
          <p className="text-base text-stone-600">
            Acompanhe mamadas, trocas de fralda, hidratação e bem-estar para compartilhar facilmente com seu pediatra.
          </p>
        </div>

        {/* Top Summary Cards (Hydration & Mood) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
          
          {/* Hydration Card */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                  <Droplets className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 text-sm">Hidratação da Mãe</h3>
                  <p className="text-xs text-stone-500">Meta recomendada: 10 a 12 copos/dia</p>
                </div>
              </div>
              <span className="text-xl font-black text-teal-600">{waterGlasses} / 12</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setWaterGlasses(Math.max(0, waterGlasses - 1))}
                className="w-9 h-9 rounded-xl bg-stone-100 text-stone-700 font-bold hover:bg-stone-200 transition-colors cursor-pointer"
              >
                -
              </button>
              <div className="flex-1 bg-stone-100 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-teal-500 h-full transition-all duration-300" 
                  style={{ width: `${Math.min(100, (waterGlasses / 12) * 100)}%` }} 
                />
              </div>
              <button
                onClick={() => setWaterGlasses(waterGlasses + 1)}
                className="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
              >
                + 1 Copo
              </button>
            </div>
          </div>

          {/* Mother Mood Check-in Card */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                  <Smile className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 text-sm">Como Você Está Se Sentindo Hoje?</h3>
                  <p className="text-xs text-stone-500">Registro diário de bem-estar</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              {[
                { rating: 1, label: 'Exausta', emoji: '😫' },
                { rating: 2, label: 'Sensível', emoji: '🥺' },
                { rating: 3, label: 'Calma', emoji: '😐' },
                { rating: 4, label: 'Bem', emoji: '🙂' },
                { rating: 5, label: 'Ótima', emoji: '🥰' },
              ].map((m) => (
                <button
                  key={m.rating}
                  onClick={() => setCurrentMood(m.rating)}
                  className={`flex-1 p-2.5 rounded-2xl text-center border transition-all cursor-pointer ${
                    currentMood === m.rating
                      ? 'bg-rose-500 text-white border-rose-600 shadow-xs scale-105 font-bold'
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  <div className="text-xl">{m.emoji}</div>
                  <div className="text-[10px] mt-1 truncate">{m.label}</div>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Tabbed Logger Box (Mamadas vs Fraldas) */}
        <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xl max-w-4xl mx-auto space-y-6">
          
          <div className="flex items-center justify-between pb-4 border-b border-stone-100">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveSubtab('mamadas')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeSubtab === 'mamadas'
                    ? 'bg-rose-600 text-white shadow-2xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                🍼 Registro de Mamadas ({feedingLogs.length})
              </button>
              <button
                onClick={() => setActiveSubtab('fraldas')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeSubtab === 'fraldas'
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                👶 Trocas de Fralda ({diaperLogs.length})
              </button>
            </div>
          </div>

          {/* Mamadas Form & List */}
          {activeSubtab === 'mamadas' && (
            <div className="space-y-6">
              <form onSubmit={addFeedingLog} className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Tipo de Mamada</label>
                    <select
                      value={feedingType}
                      onChange={(e) => setFeedingType(e.target.value as any)}
                      className="w-full p-2.5 rounded-xl bg-white border border-stone-200 text-xs text-stone-800 font-medium"
                    >
                      <option value="peito-esquerdo">Peito Esquerdo</option>
                      <option value="peito-direito">Peito Direito</option>
                      <option value="ambos">Ambos os Peitos</option>
                      <option value="mamadeira">Mamadeira / Leite Ordenhado</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Duração (Minutos)</label>
                    <input
                      type="number"
                      min="1"
                      max="120"
                      value={feedingDuration}
                      onChange={(e) => setFeedingDuration(parseInt(e.target.value, 10) || 15)}
                      className="w-full p-2.5 rounded-xl bg-white border border-stone-200 text-xs text-stone-800 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Observação rápida</label>
                    <input
                      type="text"
                      placeholder="Ex: Pega boa, arrotou bem"
                      value={feedingNotes}
                      onChange={(e) => setFeedingNotes(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-white border border-stone-200 text-xs text-stone-800 font-medium"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Registrar Mamada
                </button>
              </form>

              {/* List */}
              <div className="space-y-2">
                {feedingLogs.length === 0 ? (
                  <p className="text-center py-6 text-xs text-stone-400">Nenhuma mamada registrada hoje.</p>
                ) : (
                  feedingLogs.map((log) => (
                    <div key={log.id} className="p-3.5 rounded-2xl bg-white border border-stone-200 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200">
                          {log.timestamp}
                        </span>
                        <div>
                          <span className="font-bold text-stone-800 capitalize">
                            {log.type.replace('-', ' ')}
                          </span>
                          <span className="text-stone-500 ml-2">({log.durationMinutes} min)</span>
                          {log.notes && <p className="text-[11px] text-stone-500 italic mt-0.5">{log.notes}</p>}
                        </div>
                      </div>
                      <button
                        onClick={() => removeFeedingLog(log.id)}
                        className="text-stone-400 hover:text-rose-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Fraldas Form & List */}
          {activeSubtab === 'fraldas' && (
            <div className="space-y-6">
              <form onSubmit={addDiaperLog} className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Conteúdo da Fralda</label>
                    <select
                      value={diaperType}
                      onChange={(e) => setDiaperType(e.target.value as any)}
                      className="w-full p-2.5 rounded-xl bg-white border border-stone-200 text-xs text-stone-800 font-medium"
                    >
                      <option value="xixi">Xixi (Molhada)</option>
                      <option value="cocô">Cocô</option>
                      <option value="ambos">Xixi + Cocô</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Observação rápida (Cor, consistência)</label>
                    <input
                      type="text"
                      placeholder="Ex: Amarelo, textura normal"
                      value={diaperNotes}
                      onChange={(e) => setDiaperNotes(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-white border border-stone-200 text-xs text-stone-800 font-medium"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Registrar Troca de Fralda
                </button>
              </form>

              {/* List */}
              <div className="space-y-2">
                {diaperLogs.length === 0 ? (
                  <p className="text-center py-6 text-xs text-stone-400">Nenhuma troca de fralda registrada hoje.</p>
                ) : (
                  diaperLogs.map((log) => (
                    <div key={log.id} className="p-3.5 rounded-2xl bg-white border border-stone-200 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                          {log.timestamp}
                        </span>
                        <div>
                          <span className="font-bold text-stone-800 capitalize">
                            Fralda: {log.type}
                          </span>
                          {log.notes && <p className="text-[11px] text-stone-500 italic mt-0.5">{log.notes}</p>}
                        </div>
                      </div>
                      <button
                        onClick={() => removeDiaperLog(log.id)}
                        className="text-stone-400 hover:text-rose-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
