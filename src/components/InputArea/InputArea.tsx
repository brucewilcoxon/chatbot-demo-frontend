import React, { useState, KeyboardEvent, useRef, useEffect } from 'react';
import { useChatbotStore } from '../../store/chatbotStore';

/**
 * InputArea - Chat input component with send button
 * 
 * Features:
 * - Text input with placeholder
 * - Send button (disabled when empty or loading)
 * - Enter key to send
 * - Auto-focus on mount
 * - Loading state handling
 */
export const InputArea: React.FC = () => {
  const [input, setInput] = useState('');
  const { sendMessage, isLoading } = useChatbotStore();
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input when widget opens
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = async () => {
    if (input.trim() && !isLoading) {
      const message = input.trim();
      setInput('');
      await sendMessage(message);
      // Refocus input after sending
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isDisabled = !input.trim() || isLoading;

  return (
    <div className="flex items-center gap-2 px-4 py-3 bg-white border-t border-gray-200">
      {/* Input Field */}
      <input
        ref={inputRef}
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Type your message..."
        disabled={isLoading}
        className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60 transition-all"
      />

      {/* Send Button */}
      <button
        onClick={handleSend}
        disabled={isDisabled}
        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
          isDisabled
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:from-primary-700 hover:to-primary-800 hover:shadow-lg transform hover:scale-105 active:scale-95'
        }`}
        aria-label="Send message"
      >
        {isLoading ? (
          <svg
            className="w-5 h-5 animate-spin"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
        )}
      </button>
    </div>
  );
};
