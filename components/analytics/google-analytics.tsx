import Script from "next/script";
import { siteConfig } from "@/lib/site-config";

export function GoogleAnalytics() {
  if (!siteConfig.gaId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.gaId}`} strategy="afterInteractive" />
      <Script id="mh-tools-gtag" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${siteConfig.gaId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
