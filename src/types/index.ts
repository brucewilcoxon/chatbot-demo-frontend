// Re-export shared models
export * from '../../../shared/models';

// Legacy types for backward compatibility (can be migrated to use shared models)
export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'quick_reply' | 'product_card' | 'form';
  options?: QuickReplyOption[];
  metadata?: Record<string, any>;
}

// Alias for backward compatibility
export interface QuickReplyOption {
  label: string;
  value: string;
  action?: 'text' | 'url' | 'product' | 'stage';
  actionData?: any;
}

// Legacy UserInfo - consider migrating to LeadQualification
export interface UserInfo {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  budget?: string;
  timeline?: string;
}

export type ConversationStage =
  | 'greeting'
  | 'qualification'
  | 'product_discovery'
  | 'objection_handling'
  | 'closing'
  | 'follow_up';

export interface ChatbotState {
  messages: Message[];
  isOpen: boolean;
  isLoading: boolean;
  isLoadingProduct: boolean;
  sessionId: string | null;
  userInfo: UserInfo | null;
  conversationStage: ConversationStage;
}

export interface ChatbotActions {
  sendMessage: (text: string) => Promise<void>;
  toggleWidget: () => void;
  setSessionId: (id: string) => void;
  updateUserInfo: (info: Partial<UserInfo>) => void;
  setConversationStage: (stage: ConversationStage) => void;
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
}

export interface ApiResponse {
  message: string;
  type?: Message['type'];
  options?: QuickReplyOption[];
  metadata?: Record<string, any>;
  stage?: ConversationStage;
}
