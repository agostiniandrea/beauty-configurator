"use client";

import styled from "styled-components";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import siteConfig from "@/site.config";
import { mq } from "@/lib/breakpoints";

const FooterBar = styled.footer`
  border-top: 1px solid var(--color-border);
  background: var(--color-surface-alt);
`;

const Inner = styled.div`
  max-width: 80rem;
  margin: 0 auto;
  padding: var(--space-6) var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  text-align: center;

  ${mq.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    text-align: left;
    padding: var(--space-6);
  }
`;

const Legal = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
  justify-content: center;

  ${mq.md} {
    justify-content: flex-end;
  }
`;

const FooterLink = styled(Link)`
  font-size: var(--font-size-base);
  color: var(--color-text-muted);
  text-decoration: none;
  transition: color var(--transition-base);

  &:hover {
    color: var(--color-text-primary);
  }
`;

const Rights = styled.p`
  font-size: var(--font-size-base);
  color: var(--color-text-muted);
  margin: 0;
`;

const DemoNotice = styled.p`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  margin: 0;
  max-width: 60ch;
`;

/* Second row: a quiet authorship line, visually separated from the legal
   row by a hairline rather than extra components. Vertical padding is
   scaled down ~12.5% from --space-4/--space-5 to keep this row compact
   relative to the legal row above it; horizontal padding is untouched. */
const AttributionRow = styled.div`
  border-top: 1px solid var(--color-border);
  padding: calc(var(--space-4) * 0.875) var(--space-4) calc(var(--space-5) * 0.875);
  text-align: center;
`;

const Attribution = styled.p`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  margin: 0;
`;

/* Only "Andrea Agostini" within the attribution sentence is a link — color
   is inherited from the surrounding muted text on purpose, so the
   underline alone carries the link affordance; hover shifts to the same
   primary tone FooterLink uses, and keyboard focus gets the sitewide
   :focus-visible ring from globals.css (no custom outline needed here). */
const AttributionLink = styled.a`
  color: inherit;
  text-decoration: underline;
  transition: color var(--transition-base);

  &:hover {
    color: var(--color-text-primary);
  }
`;

export default function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <FooterBar>
      <Inner>
        <div>
          <Rights>{t("rights", { year, name: siteConfig.name })}</Rights>
          <DemoNotice>{t("demoNotice")}</DemoNotice>
        </div>
        <Legal aria-label={t("legalNavLabel")}>
          <FooterLink href="/privacy">{t("privacy")}</FooterLink>
          <FooterLink href="/cookies">{t("cookies")}</FooterLink>
          <FooterLink href="/accessibility">{t("accessibility")}</FooterLink>
        </Legal>
      </Inner>
      <AttributionRow>
        <Attribution>
          {t.rich("independentProduct", {
            link: (chunks) => (
              <AttributionLink href="https://agostiniandrea.dev/?utm_source=beauty-configurator&utm_medium=referral&utm_campaign=footer_attribution">
                {chunks}
              </AttributionLink>
            ),
          })}
        </Attribution>
      </AttributionRow>
    </FooterBar>
  );
}
