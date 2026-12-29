import type { ReactNode } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { getLocale } from "next-intl/server";
import StyledComponentsRegistry from "@/lib/registry";
import AnalyticsGate from "@/components/layout/AnalyticsGate";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body suppressHydrationWarning>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
        {/* Always rendered — AnalyticsGate gates itself on both the
            NEXT_PUBLIC_GA_ID/NEXT_PUBLIC_CLARITY_PROJECT_ID env vars being
            set (only true in the production build, see
            cloudflare-deploy.yml) and the visitor having accepted analytics
            via the cookie-consent banner (see ConsentBanner), so it mounts
            nothing locally or in any environment without those vars. The
            previous `process.env.VERCEL === "1"` guard was a leftover from
            the Vercel-hosted @vercel/analytics era: on Cloudflare Workers
            that variable is never set, so analytics silently never fired
            in production after the Cloudflare migration. */}
        <AnalyticsGate />
      </body>
    </html>
  );
}
