export const WHATSAPP_NUMBER = '923463308679'; // +92 country code for Pakistan

const DEFAULT_WHATSAPP_MESSAGE =
  "Hi! I found you on your website and I'd love to discuss a project 👋";

export const whatsAppUrl = (message = DEFAULT_WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Services offered in the enquiry form. The key is used in links: /contact?service=website
export const SERVICES = {
  website: 'Website or app',
  branding: 'Logo & branding',
  'book-cover': 'Book cover design',
  video: 'Video animation',
  multiple: 'More than one of these',
  other: 'Something else / not sure yet',
};

export const contactHref = (serviceKey) =>
  SERVICES[serviceKey] ? `/contact?service=${serviceKey}` : '/contact';

// Matches a portfolio project's `service` text to an enquiry form service.
export const serviceKeyForProject = (service = '') => {
  if (/video|animation|motion/i.test(service)) return 'video';
  if (/book/i.test(service)) return 'book-cover';
  if (/web|app/i.test(service)) return 'website';
  if (/brand|logo/i.test(service)) return 'branding';
  return undefined;
};

// Set when an enquiry has been sent, so the thank-you page knows the visit is genuine.
// A time is stored (not a one-off flag) so the page survives re-renders and refreshes.
const SENT_KEY = 'enquirySentAt';
const SENT_VALID_MS = 30 * 60 * 1000;

export const markEnquirySent = () => {
  try {
    sessionStorage.setItem(SENT_KEY, String(Date.now()));
  } catch {
    // Storage can be blocked in private browsing. The enquiry itself is already sent.
  }
};

export const wasEnquirySent = () => {
  try {
    return Date.now() - Number(sessionStorage.getItem(SENT_KEY)) < SENT_VALID_MS;
  } catch {
    return true;
  }
};
