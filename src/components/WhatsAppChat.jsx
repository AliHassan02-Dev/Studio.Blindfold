import React, { useState } from 'react';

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
        {/* WhatsApp SVG icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="wa-icon"
          aria-hidden="true"
        >
          <path
            d="M16 1C7.716 1 1 7.716 1 16c0 2.628.676 5.096 1.857 7.243L1 31l7.975-1.832A14.94 14.94 0 0 0 16 31c8.284 0 15-6.716 15-15S24.284 1 16 1zm0 27.5a12.44 12.44 0 0 1-6.357-1.745l-.455-.27-4.732 1.087 1.115-4.617-.297-.472A12.452 12.452 0 0 1 3.5 16C3.5 9.096 9.096 3.5 16 3.5S28.5 9.096 28.5 16 22.904 28.5 16 28.5zm6.84-9.31c-.375-.188-2.22-1.095-2.564-1.22-.344-.125-.595-.188-.845.188-.25.375-.97 1.22-1.188 1.47-.22.25-.438.282-.813.094-.375-.188-1.583-.583-3.015-1.858-1.114-.993-1.866-2.22-2.085-2.595-.22-.375-.023-.578.165-.765.17-.168.375-.438.563-.657.188-.22.25-.375.375-.625.125-.25.063-.469-.031-.657-.094-.188-.845-2.032-1.157-2.782-.306-.73-.617-.63-.845-.642l-.72-.013c-.25 0-.657.094-.999.469-.344.375-1.313 1.282-1.313 3.126 0 1.844 1.344 3.625 1.531 3.875.188.25 2.645 4.032 6.408 5.656.896.387 1.595.618 2.14.79.899.286 1.717.246 2.363.15.72-.108 2.22-.908 2.532-1.784.313-.876.313-1.626.22-1.784-.094-.157-.344-.25-.72-.438z"
            fill="currentColor"
          />
        </svg>
        <span className="wa-pulse" />
      </button>
    </div>
  );
};

export default WhatsAppChat;
