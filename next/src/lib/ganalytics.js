"use client";

import Script from "next/script";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export const GA_MEASUREMENT_ID = "G-Y9TDNFDRJQ";

function GoogleAnalytics( path ) {
  useEffect(() => {
    if (!window.gtag) return;
    window.gtag("config", GA_MEASUREMENT_ID, {
      page_path: path,
    });
  }, [path]);

  return null;
}

export function GoogleAnalyticsWrapper() {
  const pathname = usePathname();

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script
        id="gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', {
                  page_path: window.location.pathname,
              });
            `,
        }}
      />
      <GoogleAnalytics path={pathname} />
    </>
  );
}
