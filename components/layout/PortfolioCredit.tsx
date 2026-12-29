import styled from "styled-components";
import { useTranslations } from "next-intl";

/**
 * Small, low-emphasis line tying this demo back to its author's portfolio.
 * Deliberately plain text + a thin divider, not a logo or badge: this is an
 * attribution, not another credential to put next to the green-hosting and
 * inclusion badges.
 */
const Wrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-4) var(--space-4) var(--space-5);
`;

const Divider = styled.hr`
  width: 100%;
  max-width: 12rem;
  border: none;
  border-top: 1px solid var(--color-border);
  margin: 0;
`;

const CreditLink = styled.a`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  text-decoration: none;

  &:hover {
    color: var(--color-text-primary);
    text-decoration: underline;
  }
`;

export default function PortfolioCredit() {
  const t = useTranslations("footer");

  return (
    <Wrapper>
      <Divider />
      <CreditLink href="https://agostiniandrea.dev" target="_blank" rel="noopener noreferrer">
        {t("portfolioCredit")}
      </CreditLink>
    </Wrapper>
  );
}
