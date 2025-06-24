export const FB_PIXEL_ID = '702708296081900';

export const fbq = {
  // Dispara o evento de page view
  pageview: () => {
    window.fbq('track', 'PageView');
  },
  // Dispara eventos customizados
  track: (event, options = {}) => {
    window.fbq('track', event, options);
  },
};
