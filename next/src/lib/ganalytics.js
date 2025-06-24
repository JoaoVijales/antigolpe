"use client";
export const GA_MEASUREMENT_ID = "G-Y9TDNFDRJQ"
import { useEffect } from "react";
import { usePathname } from "next/navigation";

function GoogleAnalytics({ path }) {
    useEffect(() => {
        if (!window.gtag) return;
        window.gtag('config', GA_MEASUREMENT_ID, {
            page_path: path,
        });
    }, [path]);

    return null;
}



export function GoogleAnalyticsWrapper() {
  const pathname = usePathname();

  return <GoogleAnalytics path={pathname} />;
}
