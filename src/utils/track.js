// Sends an event to Google Analytics. Never pass names, emails, phone numbers or messages.
// Local previews are skipped so test clicks don't count as real enquiries.
const isLocal = () => /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);

export const track = (event, params = {}) => {
  if (typeof window === 'undefined' || isLocal() || typeof window.gtag !== 'function') return;
  window.gtag('event', event, params);
};

// Works out which contact action a clicked link is, if any.
export const contactEventForLink = (link) => {
  const url = new URL(link.href, window.location.href);
  if (url.protocol === 'mailto:') return 'email_click';
  if (url.protocol === 'tel:') return 'phone_click';
  if (url.hostname === 'wa.me') return 'whatsapp_click';
  if (url.origin === window.location.origin && url.pathname === '/contact') return 'contact_cta_click';
  return null;
};
