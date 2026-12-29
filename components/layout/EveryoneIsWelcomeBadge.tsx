"use client";

import styled from "styled-components";
import { useTranslations } from "next-intl";

/**
 * The "Everyone Is Welcome" badge from everyoneiswelcome.club, saved as a
 * static file (public/everyone-is-welcome.svg) and shown unmodified. Like
 * the Green Web badge it is not hotlinked: no third-party request on page
 * view, and the artwork cannot change under the page. It is a statement of
 * values from an independent initiative, not an accessibility claim (the
 * accessibility statement says so separately); the link goes back to the
 * initiative's own site.
 */
const EVERYONE_IS_WELCOME_URL = "https://everyoneiswelcome.club/";

const BadgeLink = styled.a`
  display: inline-flex;
  line-height: 0;
`;

/* Same height as GreenWebBadge's visual footprint so the two share a
   baseline in the footer row; width follows the artwork. */
const BadgeImage = styled.img`
  display: block;
  height: 3.5625rem;
  width: auto;
`;

export default function EveryoneIsWelcomeBadge() {
  const t = useTranslations("footer");

  return (
    <BadgeLink href={EVERYONE_IS_WELCOME_URL} target="_blank" rel="noopener noreferrer">
      <BadgeImage
        src="/everyone-is-welcome.svg"
        alt={t("inclusionBadgeAlt")}
        width={57}
        height={57}
        loading="lazy"
        decoding="async"
      />
    </BadgeLink>
  );
}
