import React from 'react';
import { QuickReplyOption } from '../../types';
import { useChatbotStore } from '../../store/chatbotStore';

interface QuickRepliesProps {
  options: QuickReplyOption[];
}

/**
 * QuickReplies - Quick reply button component
 * 
 * Features:
 * - Button-based quick responses
 * - Hover effects
 * - Accessible design
 */
export const QuickReplies: React.FC<QuickRepliesProps> = ({ options }) => {
  const { sendMessage } = useChatbotStore();

  const handleClick = (value: string) => {
    sendMessage(value);
  };

  return (
    <div className="flex flex-col gap-2 mt-3">
      {options.map((option, index) => (
        <button
          key={index}
          onClick={() => handleClick(option.value)}
          className="px-4 py-2 text-left text-sm bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-full transition-colors hover:border-primary-300 hover:translate-x-1 active:translate-x-0.5"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
