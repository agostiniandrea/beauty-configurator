"use client";

import { useSyncExternalStore } from "react";
import AnalyticsScripts from "@/components/layout/AnalyticsScripts";
import { CONSENT_EVENT, readConsent } from "@/lib/consent";

function subscribe(callback: () => void) {
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  return readConsent() === "accepted";
}

// Server (and the pre-hydration client pass) never has consent yet — the
// real value is read from localStorage once mounted, same approach as
// lib/ClientOnly.tsx.
function getServerSnapshot() {
  return false;
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;

/**
 * Mounts GA4 + Microsoft Clarity (via AnalyticsScripts) only after the
 * visitor has actively accepted analytics via ConsentBanner
 * (components/layout/ConsentBanner.tsx). The two components live in
 * different parts of the tree (this one is rendered from the root layout,
 * outside next-intl's provider) so they coordinate through localStorage + a
 * CustomEvent rather than React props/context — same pattern
 * personal-website uses for the same reason.
 */
export default function AnalyticsGate() {
  const accepted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return <AnalyticsScripts gaId={GA_ID} clarityId={CLARITY_ID} hasConsent={accepted} />;
}
