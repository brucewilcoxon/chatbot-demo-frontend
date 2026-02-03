import React, { useState } from 'react';
import { useChatbotStore } from '../../store/chatbotStore';

interface HandoffFormProps {
  missingField?: 'name' | 'contact';
  collectedName?: string;
}

/**
 * HandoffForm - Form for collecting contact info for human handoff
 * 
 * Features:
 * - Name input
 * - Email or phone input
 * - Validation
 * - Submit to chatbot
 */
export const HandoffForm: React.FC<HandoffFormProps> = ({ 
  missingField, 
  collectedName 
}) => {
  const [name, setName] = useState(collectedName || '');
  const [contact, setContact] = useState('');
  const [contactType, setContactType] = useState<'email' | 'phone'>('email');
  const [errors, setErrors] = useState<{ name?: string; contact?: string }>({});
  const { sendMessage, isLoading } = useChatbotStore();

  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length >= 10;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { name?: string; contact?: string } = {};

    // Validate name
    if (!name.trim()) {
      newErrors.name = 'El nombre es requerido';
    } else if (name.trim().length < 2) {
      newErrors.name = 'El nombre debe tener al menos 2 caracteres';
    }

    // Validate contact
    if (!contact.trim()) {
      newErrors.contact = 'Email o teléfono es requerido';
    } else if (contactType === 'email' && !validateEmail(contact)) {
      newErrors.contact = 'Por favor ingresa un email válido';
    } else if (contactType === 'phone' && !validatePhone(contact)) {
      newErrors.contact = 'Por favor ingresa un teléfono válido';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Send contact info to chatbot
    let message = '';
    if (!collectedName) {
      message = `Mi nombre es ${name.trim()}`;
      sendMessage(message);
      setTimeout(() => {
        sendMessage(contact.trim());
      }, 500);
    } else {
      message = contact.trim();
      sendMessage(message);
    }
  };

  // Auto-detect contact type
  const handleContactChange = (value: string) => {
    setContact(value);
    setErrors({ ...errors, contact: undefined });
    
    // Auto-detect if it's email or phone
    if (value.includes('@')) {
      setContactType('email');
    } else if (/\d/.test(value)) {
      setContactType('phone');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-4">
      {/* Name Field */}
      {!collectedName && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors({ ...errors, name: undefined });
            }}
            placeholder="Tu nombre completo"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
            disabled={isLoading}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-500">{errors.name}</p>
          )}
        </div>
      )}

      {/* Contact Field */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {contactType === 'email' ? 'Email' : 'Teléfono'} *
        </label>
        <div className="flex gap-2">
          <input
            type={contactType === 'email' ? 'email' : 'tel'}
            value={contact}
            onChange={(e) => handleContactChange(e.target.value)}
            placeholder={contactType === 'email' ? 'tu@email.com' : '+1 234 567 8900'}
            className={`flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.contact ? 'border-red-500' : 'border-gray-300'
            }`}
            disabled={isLoading}
          />
          <button
            type="button"
            onClick={() => setContactType(contactType === 'email' ? 'phone' : 'email')}
            className="px-3 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            title={contactType === 'email' ? 'Cambiar a teléfono' : 'Cambiar a email'}
          >
            {contactType === 'email' ? '📧' : '📱'}
          </button>
        </div>
        {errors.contact && (
          <p className="mt-1 text-xs text-red-500">{errors.contact}</p>
        )}
        <p className="mt-1 text-xs text-gray-500">
          Puedes usar email o teléfono
        </p>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading || !name.trim() || !contact.trim()}
        className="w-full px-4 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg font-medium hover:from-primary-700 hover:to-primary-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98]"
      >
        {isLoading ? 'Enviando...' : 'Enviar información'}
      </button>
    </form>
  );
};
