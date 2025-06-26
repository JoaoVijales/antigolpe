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


export function viewSection(hasTracked, ref, nametrack) {
    if (!ref.current || hasTracked.current) return;

    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting && window.fbq && !hasTracked.current) {
                window.fbq('trackCustom', nametrack, {
                    origem: 'landing_page',
                });
                hasTracked.current = true;
                observer.disconnect();
            }
        },
        {
            threshold: 0.5, // 50% do elemento visível
        }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();

}




import { useEffect, useRef } from 'react';

export function usePixelObserver(
  ref,
  evento,
  params,
  threshold = 0.5
) {
  const hasTracked = useRef(false);

  useEffect(() => {
    if (!ref.current || hasTracked.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && typeof window !== 'undefined' && window.fbq && !hasTracked.current) {
          window.fbq('trackCustom', evento, params);
          hasTracked.current = true;
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [ref, evento, params, threshold]);
}