import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ChatAssistant } from './components/ChatAssistant';
import { QuickCareGuide } from './components/QuickCareGuide';
import { RedFlagsAlerts } from './components/RedFlagsAlerts';
import { PostpartumTracker } from './components/PostpartumTracker';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { CategoryType } from './types';

export default function App() {
  const [activePrompt, setActivePrompt] = useState<string | undefined>();
  const [activeCategory, setActiveCategory] = useState<CategoryType | undefined>();

  const handleSelectTopicPrompt = (prompt: string, category: string) => {
    setActivePrompt(prompt);
    setActiveCategory(category as CategoryType);
    
    // Smooth scroll to chat section
    const chatElement = document.getElementById('chat');
    if (chatElement) {
      chatElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenChat = () => {
    const chatElement = document.getElementById('chat');
    if (chatElement) {
      chatElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-rose-200 selection:text-rose-900">
      {/* Navbar */}
      <Header onOpenChat={handleOpenChat} />

      <main>
        {/* Hero Section */}
        <HeroSection 
          onSelectTopicPrompt={handleSelectTopicPrompt} 
          onOpenChat={handleOpenChat} 
        />

        {/* Chat Assistant (Connected to Gemini API) */}
        <ChatAssistant 
          initialPrompt={activePrompt} 
          initialCategory={activeCategory} 
        />

        {/* Quick Care Medical Guide */}
        <QuickCareGuide 
          onAskGuideTopic={(topic) => handleSelectTopicPrompt(topic, 'amamentacao')} 
        />

        {/* Red Flags Emergency Signs */}
        <RedFlagsAlerts />

        {/* Postpartum Tracker (Diario do Bebê e da Mãe) */}
        <PostpartumTracker />

        {/* FAQ Section */}
        <FAQSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
