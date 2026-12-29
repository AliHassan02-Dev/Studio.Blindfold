let hasArrived = false;

// Call when a page opens. Moving to another page starts it at the top. The very first page is left alone:
// a visitor may already be scrolling before the site has finished starting up.
export const startAtTop = () => {
  if (hasArrived) window.scrollTo(0, 0);
};

export const markArrived = () => {
  requestAnimationFrame(() => { hasArrived = true; });
};
