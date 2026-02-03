import { create } from 'zustand';
import { ChatbotState, ChatbotActions, Message, ConversationStage, UserInfo } from '../types';

interface ChatbotStore extends ChatbotState, ChatbotActions {}

const initialState: ChatbotState = {
  messages: [],
  isOpen: false,
  isLoading: false,
  isLoadingProduct: false,
  sessionId: null,
  userInfo: null,
  conversationStage: 'greeting',
};

export const useChatbotStore = create<ChatbotStore>((set, get) => ({
  ...initialState,

  toggleWidget: () => {
    const wasOpen = get().isOpen;
    set((state) => ({ isOpen: !state.isOpen }));
    
    // Initialize conversation when opening for the first time
    if (wasOpen === false && get().messages.length === 0) {
      get().initializeConversation();
    }
  },

  initializeConversation: async () => {
    // Create session
    const sessionId = await fetch('/api/chat/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    })
      .then((res) => res.json())
      .then((data) => data.sessionId);

    set({ sessionId });

    // Add welcome message
    get().addMessage({
      text: "Hi! 👋 I'm here to help you find the perfect solution. What are you looking for today?",
      sender: 'bot',
      type: 'text',
    });
  },

  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: `msg-${Date.now()}-${Math.random()}`,
      timestamp: new Date(),
    };

    set((state) => ({
      messages: [...state.messages, newMessage],
    }));
  },

  sendMessage: async (text: string) => {
    const { sessionId, conversationStage } = get();

    // Optimistic update - add user message immediately
    get().addMessage({
      text,
      sender: 'user',
      type: 'text',
    });

    set({ isLoading: true });

    try {
      const response = await fetch('/api/chat/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          sessionId,
          stage: conversationStage,
          context: get().userInfo,
        }),
      });

      const data = await response.json();

      // Check if product details need real-time data
      if (data.metadata?.needsRealtimeData && data.metadata?.productId) {
        set({ isLoadingProduct: true });
        
        try {
          // Fetch real-time product data
          const productResponse = await fetch(`/api/products/${data.metadata.productId}/realtime`);
          const productData = await productResponse.json();
          
          // Update message with real-time data
          const product = data.metadata.product;
          const stockMessage = productData.stock === 0 
            ? `📊 **Stock:** Out of stock ❌`
            : productData.stock < 5
            ? `📊 **Stock:** ${productData.stock} units available ⚠️ **URGENT - Only ${productData.stock} left!**`
            : `📊 **Stock:** ${productData.stock} units available`;
          
          const urgencyMessage = productData.isLowStock 
            ? `\n\n🚨 **Hurry!** Only ${productData.stock} left in stock!`
            : '';
          
          const updatedMessage = `Here's everything about **${product.name}**: 📦\n\n${product.description}\n\n💰 **Price:** $${productData.price.toFixed(2)}\n${stockMessage}${urgencyMessage}\n\nWould you like to add this to your cart?`;
          
          // Replace the loading message with real data
          const messages = get().messages;
          const lastMessageIndex = messages.length - 1;
          if (messages[lastMessageIndex]?.sender === 'bot') {
            messages[lastMessageIndex] = {
              ...messages[lastMessageIndex],
              text: updatedMessage,
              options: [
                { label: "🛒 Add to Cart", value: `add-to-cart:${product.id}` },
                { label: "💰 See Price Options", value: `pricing:${product.id}` },
                { label: "❓ Ask a Question", value: `ask-question:${product.id}` },
                { label: "🔙 See Other Products", value: "other-products" },
                { label: "👤 Talk to Human", value: "human-agent" }
              ],
              metadata: {
                ...data.metadata,
                product: { ...product, stock: productData.stock, price: productData.price },
                realtimeData: productData
              }
            };
            set({ messages: [...messages] });
          }
        } catch (error) {
          console.error('Error fetching product data:', error);
          // Fallback to cached data
          get().addMessage({
            text: data.message,
            sender: 'bot',
            type: data.type || 'text',
            options: data.options,
            metadata: data.metadata,
          });
        } finally {
          set({ isLoadingProduct: false });
        }
      } else {
        // Add bot response normally
        get().addMessage({
          text: data.message,
          sender: 'bot',
          type: data.type || 'text',
          options: data.options,
          metadata: data.metadata,
        });
      }

      // Update conversation stage if provided
      if (data.stage) {
        set({ conversationStage: data.stage });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      get().addMessage({
        text: "Sorry, I'm having trouble connecting. Please try again.",
        sender: 'bot',
        type: 'text',
      });
    } finally {
      set({ isLoading: false });
    }
  },

  setSessionId: (id: string) => {
    set({ sessionId: id });
  },

  updateUserInfo: (info: Partial<UserInfo>) => {
    set((state) => ({
      userInfo: { ...state.userInfo, ...info } as UserInfo,
    }));
  },

  setConversationStage: (stage: ConversationStage) => {
    set({ conversationStage: stage });
  },
}));
