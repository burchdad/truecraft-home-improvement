// Deliberately send event names only, never form values, request IDs or contact details.
function trackEvent(name) {
  try {
    if (typeof window.gtag === 'function') window.gtag('event', name);
  } catch {
    // Analytics must not interrupt native phone links or estimate confirmation.
  }
}

export function trackAcceptedEstimate() {
  trackEvent('estimate_request_accepted');
}

export function trackPhoneLinks(doc = document) {
  doc.addEventListener('click', event => {
    if (!event.defaultPrevented && event.target?.closest?.('a[href^="tel:"]')) {
      trackEvent('phone_link_click');
    }
  });
}
