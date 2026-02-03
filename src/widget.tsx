import React from 'react';
import ReactDOM from 'react-dom/client';
import { ChatWidget } from './components/ChatWidget/ChatWidget';
import './styles/global.css';

// Widget initialization function for embedding
(window as any).ChatbotWidget = {
  init: (config: { apiUrl?: string; position?: string }) => {
    const container = document.createElement('div');
    container.id = 'chatbot-widget-root';
    document.body.appendChild(container);

    const root = ReactDOM.createRoot(container);
    root.render(
      <React.StrictMode>
        <ChatWidget />
      </React.StrictMode>
    );
  },
};

// Auto-initialize if script is loaded directly
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    (window as any).ChatbotWidget.init({});
  });
} else {
  (window as any).ChatbotWidget.init({});
}
