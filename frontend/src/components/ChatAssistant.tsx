import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, Bot, User, AlertTriangle, RefreshCw, Volume2, VolumeX, Copy, Check, 
  Sparkles, Heart, ShieldAlert, Baby, Activity, Smile, MessageSquare, Info
} from 'lucide-react';
import { ChatMessage, CategoryType } from '../types';

interface ChatAssistantProps {
  initialPrompt?: string;
  initialCategory?: CategoryType;
}

export const ChatAssistant: React.FC<ChatAssistantProps> = ({ initialPrompt, initialCategory }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Olá, mamãe! Sou a AcolheMãe, sua assistente virtual de apoio ao pós-parto e recém-nascido. Estou aqui para responder dúvidas sobre amamentação, recuperação física, cuidados com o bebê e bem-estar emocional. Como posso te ajudar hoje?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedQuestions: [
        'Como saber se meu bebê está fazendo a pega correta?',
        'O que fazer quando o bebê tem cólicas à noite?',
        'Quais são os sinais de alerta de febre no recém-nascido?',
      ],
    },
  ]);

  const [input, setInput] = useState('');
  const [category, setCategory] = useState<CategoryType>('todomas');
  const [isLoading, setIsLoading] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Handle pre-filled prompts from Hero or topics
  useEffect(() => {
    if (initialPrompt) {
      if (initialCategory) setCategory(initialCategory);
      handleSendMessage(initialPrompt);
    }
  }, [initialPrompt]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || input.trim();
    if (!text || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      category,
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.map((m) => ({ sender: m.sender, text: m.text })),
          category,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || `Erro HTTP ${response.status}`);
      }

      if (data.success && data.data) {
        const assistantMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: 'assistant',
          text: data.data.replyText || 'Desculpe, não consegui entender totalmente. Pode reformular?',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isRedFlag: data.data.isRedFlag || false,
          redFlagTitle: data.data.redFlagTitle,
          redFlagAction: data.data.redFlagAction,
          suggestedQuestions: data.data.suggestedQuestions || [],
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } else {
        throw new Error(data.error || 'Erro na resposta do assistente');
      }
    } catch (err: any) {
      console.error('Erro ao comunicar com o servidor:', err);
      const errorText = String(err?.message || '');
      const isRateLimit = errorText.includes('Limite de requisições') || errorText.includes('Quota');
      const isConfigOrAuthError = errorText.includes('chave da API') || errorText.includes('inválida') || errorText.includes('permissão');
      const isModelError = errorText.includes('modelo') || errorText.includes('Groq');
      const serverErrorMessage = errorText && !errorText.includes('Erro na resposta do assistente')
        ? errorText
        : 'Desculpe, tive uma oscilação na conexão com a inteligência médica. Lembre-se: em caso de febre ou dor forte no bebê ou na mãe, procure atendimento médico imediato (SAMU 192).';

      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: serverErrorMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isRedFlag: !(isRateLimit || isConfigOrAuthError || isModelError),
        redFlagTitle: isRateLimit
          ? 'Limite Temporário da API'
          : isConfigOrAuthError
            ? 'Configuração da API'
            : isModelError
              ? 'Modelo de IA Indisponível'
              : 'Alerta de Conexão ou Servidor',
        redFlagAction: isRateLimit
          ? 'O limite de uso gratuito da API foi atingido temporariamente. Aguarde de 30 a 60 segundos e tente novamente.'
          : isConfigOrAuthError
            ? 'Verifique a chave da API configurada no ambiente atual e reinicie a aplicação ou faça novo deploy.'
            : isModelError
              ? 'Verifique se o modelo configurado está disponível para sua conta Groq ou troque para outro modelo compatível.'
              : 'Se você ou o bebê apresentarem sintomas urgentes, ligue 192 ou procure o Pronto-Socorro.',
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSpeech = (msgId: string, text: string) => {
    if ('speechSynthesis' in window) {
      if (speakingMessageId === msgId) {
        window.speechSynthesis.cancel();
        setSpeakingMessageId(null);
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.rate = 1.0;
      utterance.onend = () => setSpeakingMessageId(null);
      utterance.onerror = () => setSpeakingMessageId(null);
      setSpeakingMessageId(msgId);
      window.speechSynthesis.speak(utterance);
    }
  };

  const copyToClipboard = (msgId: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(msgId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearChat = () => {
    if (window.confirm('Deseja reiniciar a conversa?')) {
      setMessages([
        {
          id: 'welcome-' + Date.now(),
          sender: 'assistant',
          text: 'Conversa reiniciada. Em que posso te ajudar neste momento?',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedQuestions: [
            'Como funciona a amamentação em livre demanda?',
            'O que é o coto umbilical e como limpar?',
            'Quais os sinais do baby blues?',
          ],
        },
      ]);
    }
  };

  return (
    <section id="chat" className="py-10 bg-stone-50 border-y border-stone-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-semibold">
            <Bot className="w-3.5 h-3.5" /> Assistente Virtual com IA Médica
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display">
            Converse com a AcolheMãe
          </h2>
          <p className="text-sm text-stone-600">
            Respostas acolhedoras e orientações médicas atualizadas em tempo real sobre seu pós-parto e bebê.
          </p>
        </div>

        {/* Main Chat Box Container */}
        <div className="bg-white rounded-3xl border border-stone-200 shadow-xl overflow-hidden flex flex-col h-[650px] max-h-[85vh]">
          
          {/* Chat Header Controls */}
          <div className="p-4 bg-stone-50/90 border-b border-stone-200 flex flex-wrap items-center justify-between gap-3">
            
            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-xs">
              <button
                onClick={() => setCategory('todomas')}
                className={`px-3 py-1.5 rounded-xl font-medium transition-all whitespace-nowrap cursor-pointer ${
                  category === 'todomas'
                    ? 'bg-rose-600 text-white shadow-2xs font-semibold'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                Geral
              </button>
              <button
                onClick={() => setCategory('amamentacao')}
                className={`px-3 py-1.5 rounded-xl font-medium transition-all whitespace-nowrap flex items-center gap-1 cursor-pointer ${
                  category === 'amamentacao'
                    ? 'bg-rose-600 text-white shadow-2xs font-semibold'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                <Heart className="w-3 h-3 text-rose-400" /> Amamentação
              </button>
              <button
                onClick={() => setCategory('bebe')}
                className={`px-3 py-1.5 rounded-xl font-medium transition-all whitespace-nowrap flex items-center gap-1 cursor-pointer ${
                  category === 'bebe'
                    ? 'bg-rose-600 text-white shadow-2xs font-semibold'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                <Baby className="w-3 h-3 text-amber-500" /> Bebê / RN
              </button>
              <button
                onClick={() => setCategory('mae')}
                className={`px-3 py-1.5 rounded-xl font-medium transition-all whitespace-nowrap flex items-center gap-1 cursor-pointer ${
                  category === 'mae'
                    ? 'bg-rose-600 text-white shadow-2xs font-semibold'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                <Activity className="w-3 h-3 text-teal-600" /> Pós-parto
              </button>
              <button
                onClick={() => setCategory('saude-mental')}
                className={`px-3 py-1.5 rounded-xl font-medium transition-all whitespace-nowrap flex items-center gap-1 cursor-pointer ${
                  category === 'saude-mental'
                    ? 'bg-rose-600 text-white shadow-2xs font-semibold'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                <Smile className="w-3 h-3 text-indigo-500" /> Saúde Mental
              </button>
            </div>

            {/* Clear Chat Action */}
            <button
              onClick={clearChat}
              className="px-2.5 py-1.5 rounded-xl text-[#9D9D9D] hover:text-[#E8A2A2] hover:bg-[#F7F6F5] transition-colors text-xs flex items-center gap-1 ml-auto cursor-pointer"
              title="Reiniciar chat"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Limpar
            </button>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-[#FCFBFA]/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-white text-xs font-bold ${
                    msg.sender === 'user'
                      ? 'bg-[#2D2D2D]'
                      : 'bg-[#E8A2A2]'
                  }`}
                >
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble Container */}
                <div className="space-y-2 max-w-[85%] sm:max-w-[80%]">
                  <div
                    className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#E8A2A2] text-white rounded-tr-none'
                        : 'bg-[#F7F6F5] text-[#3D3D3D] rounded-tl-none'
                    }`}
                  >
                    {/* Red Flag Warning Box */}
                    {msg.isRedFlag && (
                      <div className="mb-3 p-3.5 rounded-xl bg-[#FDF2F2] border border-[#F0EBE5] text-[#2D2D2D] space-y-1.5">
                        <div className="flex items-center gap-2 font-bold text-xs text-[#E8A2A2]">
                          <AlertTriangle className="w-4 h-4 text-[#E8A2A2] shrink-0" />
                          <span>{msg.redFlagTitle || 'SINAL DE ALERTA MÉDICO DETECTADO'}</span>
                        </div>
                        <p className="text-xs font-medium text-[#2D2D2D]">
                          {msg.redFlagAction || 'Procure atendimento médico imediato ou ligue 192 (SAMU).'}
                        </p>
                      </div>
                    )}

                    <div className="whitespace-pre-wrap">{msg.text}</div>

                    {/* Footer Actions (Speech, Copy, Time) */}
                    <div
                      className={`mt-2 pt-2 border-t flex items-center justify-between text-[11px] ${
                        msg.sender === 'user'
                          ? 'border-white/20 text-white/80'
                          : 'border-[#F0EBE5] text-[#9D9D9D]'
                      }`}
                    >
                      <span>{msg.timestamp}</span>

                      {msg.sender === 'assistant' && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleSpeech(msg.id, msg.text)}
                            className="p-1 hover:text-[#E8A2A2] transition-colors cursor-pointer"
                            title="Ouvir resposta em voz alta"
                          >
                            {speakingMessageId === msg.id ? (
                              <VolumeX className="w-3.5 h-3.5 text-[#E8A2A2] animate-pulse" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            onClick={() => copyToClipboard(msg.id, msg.text)}
                            className="p-1 hover:text-[#E8A2A2] transition-colors cursor-pointer"
                            title="Copiar texto"
                          >
                            {copiedId === msg.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Suggested Follow-up Question Chips */}
                  {msg.sender === 'assistant' && msg.suggestedQuestions && msg.suggestedQuestions.length > 0 && (
                    <div className="pt-1 flex flex-wrap gap-1.5">
                      {msg.suggestedQuestions.map((q, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSendMessage(q)}
                          className="text-left text-xs px-3.5 py-1.5 rounded-full bg-white hover:bg-[#FDF2F2] text-[#3D3D3D] hover:text-[#E8A2A2] border border-[#F0EBE5] transition-all flex items-center gap-1.5 cursor-pointer"
                        >
                          <Sparkles className="w-3 h-3 text-[#E8A2A2] shrink-0" />
                          <span>{q}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex gap-3 max-w-xl">
                <div className="w-9 h-9 rounded-full bg-[#E8A2A2] flex items-center justify-center text-white shrink-0">
                  <Bot className="w-4 h-4 animate-spin" />
                </div>
                <div className="p-4 rounded-2xl bg-[#F7F6F5] text-[#6D6D6D] text-xs flex items-center gap-2 rounded-tl-none">
                  <span className="w-2 h-2 rounded-full bg-[#E8A2A2] animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-[#E8A2A2] animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-[#E8A2A2] animate-bounce [animation-delay:0.4s]" />
                  <span className="ml-1 text-[#9D9D9D]">Consultando diretrizes médicas do pós-parto...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Bar */}
          <div className="p-4 bg-white border-t border-[#F0EBE5] space-y-2">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="relative flex items-center"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Digite sua dúvida aqui..."
                className="w-full bg-[#FCFBFA] border border-[#F0EBE5] rounded-2xl py-3.5 px-5 pr-14 text-sm text-[#3D3D3D] placeholder:text-[#BABABA] focus:outline-none focus:border-[#E8A2A2] transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="absolute right-2 w-10 h-10 bg-[#E8A2A2] hover:bg-[#d89090] disabled:opacity-50 text-white rounded-xl flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="flex items-center justify-between text-[10px] text-[#BABABA] px-1 pt-1">
              <span className="flex items-center gap-1">
                <Info className="w-3 h-3 text-[#BABABA]" />
                Lembre-se: Esta IA não substitui o diagnóstico médico presencial em casos de urgência.
              </span>
              <span className="hidden sm:block text-[#9D9D9D]">Gemini 3.6 Flash</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
