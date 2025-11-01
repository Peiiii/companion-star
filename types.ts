
export interface Symbiont {
  id: string;
  name: string;
  personality: string;
  catchphrase: string;
  avatarColor: string;
  description: string;
  systemInstruction: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  content: string;
  symbiontId?: string;
}
