export const GA_MEASUREMENT_ID = "G-Y9TDNFDRJQ"
import { useEffect } from "react";

export function GoogleAnalytics({ path }) {
    useEffect(() => {
        if (!window.gtag) return;
        window.gtag('config', GA_MEASUREMENT_ID, {
            page_path: path,
        });
    }, [path]);

    return null;
}
