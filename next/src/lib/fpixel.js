export const FB_PIXEL_ID = '762827079644277';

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
