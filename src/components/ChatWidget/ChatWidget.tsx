import React from 'react';
import { useChatbotStore } from '../../store/chatbotStore';
import { MessageList } from '../MessageList/MessageList';
import { InputArea } from '../InputArea/InputArea';

/**
 * ChatWidget - Main chatbot widget component
 * 
 * Features:
 * - Floating chat button that expands to full chat window
 * - Modern, clean design with smooth animations
 * - Responsive design for mobile and desktop
 */
export const ChatWidget: React.FC = () => {
  const { isOpen, toggleWidget } = useChatbotStore();

  return (
    <div className="fixed bottom-6 right-6 z-[10000] font-sans sm:bottom-4 sm:right-4">
      {/* Chat Window */}
      {isOpen && (
        <div className="flex flex-col w-[380px] h-[600px] bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-up md:w-[420px] md:h-[650px] max-h-[90vh] max-w-[calc(100vw-2rem)] sm:w-screen sm:h-screen sm:max-w-full sm:rounded-none sm:bottom-0 sm:right-0">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold">FitFuel Assistant</h3>
                <p className="text-xs text-white/80">We're here to help</p>
              </div>
            </div>
            <button
              onClick={toggleWidget}
              className="w-8 h-8 rounded-lg hover:bg-white/20 transition-colors flex items-center justify-center text-xl leading-none"
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          {/* Messages Area */}
          <MessageList />

          {/* Input Area */}
          <InputArea />
        </div>
      )}

      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={toggleWidget}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 flex items-center justify-center group"
          aria-label="Open chat"
        >
          <svg
            className="w-7 h-7 group-hover:scale-110 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          {/* Notification Badge */}
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
        </button>
      )}
    </div>
  );
};
