import React from 'react';
import { Message } from '../../types';
import { QuickReplies } from '../QuickReplies/QuickReplies';
import { HandoffForm } from '../HandoffForm/HandoffForm';

interface MessageItemProps {
  message: Message;
}

/**
 * MessageItem - Individual message bubble component
 * 
 * Features:
 * - Distinct styling for user vs bot messages
 * - Timestamp display
 * - Quick reply buttons support
 * - Smooth animations
 */
export const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const isUser = message.sender === 'user';

  return (
    <div
      className={`flex flex-col max-w-[85%] animate-fade-in ${
        isUser ? 'items-end ml-auto' : 'items-start'
      }`}
    >
      {/* Message Bubble */}
      <div
        className={`rounded-2xl px-4 py-2.5 shadow-sm ${
          isUser
            ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-br-sm'
            : 'bg-white text-gray-800 rounded-bl-sm border border-gray-100'
        }`}
      >
        {/* Message Text */}
        <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
          {message.text}
        </p>

        {/* Quick Reply Buttons */}
        {message.options && message.options.length > 0 && (
          <div className="mt-3">
            <QuickReplies options={message.options} />
          </div>
        )}

        {/* Handoff Form */}
        {message.type === 'form' && message.metadata?.formType === 'handoff' && (
          <div className="mt-3">
            <HandoffForm
              missingField={message.metadata.missingField}
              collectedName={message.metadata.collectedName}
            />
          </div>
        )}
      </div>

      {/* Timestamp */}
      <span
        className={`text-xs text-gray-400 mt-1 px-1 ${
          isUser ? 'text-right' : 'text-left'
        }`}
      >
        {message.timestamp.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })}
      </span>
    </div>
  );
};
