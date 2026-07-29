'use client';

import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '923140341251'; // +92 country code for Pakistan
const PRE_FILLED_MSG = encodeURIComponent(
  "Hi! I found you on your website and I'd love to discuss a project 👋"
);

const WhatsAppChat = () => {
  const [tooltip, setTooltip] = useState(false);

  const handleClick = () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${PRE_FILLED_MSG}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="wa-widget">
      {tooltip && (
        <div className="wa-tooltip">
          <span>Chat on WhatsApp</span>
        </div>
      )}
      <button
        className="wa-btn"
        onClick={handleClick}
        onMouseEnter={() => setTooltip(true)}
        onMouseLeave={() => setTooltip(false)}
        aria-label="Chat with us on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <MessageCircle className="wa-icon" size={26} strokeWidth={1.8} aria-hidden="true" />
        <span className="wa-pulse" />
      </button>
    </div>
  );
};

export default WhatsAppChat;
