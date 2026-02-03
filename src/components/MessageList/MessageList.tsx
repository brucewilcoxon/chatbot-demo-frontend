import React, { useEffect, useRef } from 'react';
import { useChatbotStore } from '../../store/chatbotStore';
import { MessageItem } from '../MessageItem/MessageItem';
import { TypingIndicator } from '../TypingIndicator/TypingIndicator';

/**
 * MessageList - Scrollable container for chat messages
 * 
 * Features:
 * - Auto-scrolls to bottom on new messages
 * - Smooth scrolling behavior
 * - Handles empty state
 */
export const MessageList: React.FC = () => {
  const { messages, isLoading, isLoadingProduct } = useChatbotStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, isLoadingProduct]);

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto px-4 py-6 bg-gray-50 space-y-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent hover:scrollbar-thumb-gray-400"
    >
      {/* Empty State */}
      {messages.length === 0 && !isLoading && (
        <div className="flex flex-col items-center justify-center h-full text-gray-400">
          <svg
            className="w-16 h-16 mb-4 opacity-50"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          <p className="text-sm">Start a conversation...</p>
        </div>
      )}

      {/* Messages */}
      {messages.map((message) => (
        <MessageItem key={message.id} message={message} />
      ))}

      {/* Typing Indicator */}
      {(isLoading || isLoadingProduct) && <TypingIndicator />}

      {/* Scroll Anchor */}
      <div ref={messagesEndRef} className="h-1" />
    </div>
  );
};
