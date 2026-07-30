export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  category?: string;
  isRedFlag?: boolean;
  redFlagTitle?: string;
  redFlagAction?: string;
  suggestedQuestions?: string[];
}

export type CategoryType = 'todomas' | 'amamentacao' | 'bebe' | 'mae' | 'saude-mental';

export interface PostpartumTopic {
  id: string;
  title: string;
  description: string;
  category: CategoryType;
  prompt: string;
  iconName: string;
}

export interface CareGuideItem {
  id: string;
  title: string;
  category: 'mae' | 'bebe' | 'amamentacao' | 'mental';
  summary: string;
  tips: string[];
  warningSigns: string[];
}

export interface FeedingLog {
  id: string;
  timestamp: string;
  type: 'peito-esquerdo' | 'peito-direito' | 'ambos' | 'mamadeira';
  durationMinutes: number;
  notes?: string;
}

export interface DiaperLog {
  id: string;
  timestamp: string;
  type: 'xixi' | 'coco' | 'ambos';
  notes?: string;
}

export interface MoodLog {
  id: string;
  date: string;
  rating: number; // 1 to 5
  note?: string;
}
