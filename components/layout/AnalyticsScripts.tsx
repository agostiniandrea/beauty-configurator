import Script from "next/script";

interface AnalyticsScriptsProps {
  gaId?: string;
  clarityId?: string;
  hasConsent: boolean;
}

/**
 * Mirrors personal-website's components/molecules/AnalyticsScripts: GA4 +
 * Microsoft Clarity, both gated behind explicit consent (see ConsentBanner /
 * lib/consent.ts). Unlike personal-website there's no hostname allowlist
 * here — this app has a single production domain
 * (beauty-configurator.agostiniandrea.dev), so hasConsent is the only gate.
 * Rendered from AnalyticsGate, which is the thing that actually reads
 * consent state and decides whether to mount this at all.
 */
export default function AnalyticsScripts({ gaId, clarityId, hasConsent }: AnalyticsScriptsProps) {
  if (!hasConsent) return null;

  return (
    <>
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gaId}');
          `}</Script>
        </>
      )}
      {clarityId && (
        <Script id="clarity-init" strategy="afterInteractive">{`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window,document,"clarity","script","${clarityId}");
        `}</Script>
      )}
    </>
  );
}
