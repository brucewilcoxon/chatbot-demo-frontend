import React from 'react';

/**
 * TypingIndicator - Animated typing indicator
 * 
 * Features:
 * - Three bouncing dots animation
 * - Matches bot message styling
 * - Smooth, subtle animation
 */
export const TypingIndicator: React.FC = () => {
  return (
    <div className="flex items-center px-4 py-2.5 bg-white rounded-2xl rounded-bl-sm border border-gray-100 shadow-sm max-w-[80px]">
      <div className="flex gap-1.5">
        <span
          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce-subtle"
          style={{ animationDelay: '0ms' }}
        />
        <span
          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce-subtle"
          style={{ animationDelay: '200ms' }}
        />
        <span
          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce-subtle"
          style={{ animationDelay: '400ms' }}
        />
      </div>
    </div>
  );
};
