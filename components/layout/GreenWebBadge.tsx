import styled from "styled-components";

/**
 * The Green Web Foundation's "Green Hosting" badge, saved as a static file
 * (public/assets/green-hosting-badge.png) rather than hotlinked from
 * app.greenweb.org: no third-party request on page view, and the image
 * cannot change under the page. The link goes to the live check against
 * this site's own domain, so anyone can verify the claim themselves.
 * Re-save the PNG (and update the check URL) if the hosting provider ever
 * changes.
 */
const GREEN_WEB_CHECK_URL =
  "https://www.thegreenwebfoundation.org/green-web-check/?url=beauty-configurator.agostiniandrea.dev";

const BadgeLink = styled.a`
  display: inline-flex;
  line-height: 0;
`;

const BadgeImage = styled.img`
  height: auto;
  width: 120px;
`;

export default function GreenWebBadge() {
  return (
    <BadgeLink href={GREEN_WEB_CHECK_URL} target="_blank" rel="noopener noreferrer">
      <BadgeImage
        src="/assets/green-hosting-badge.png"
        alt="This website runs on green hosting – verified by thegreenwebfoundation.org"
        width={200}
        height={95}
        loading="lazy"
        decoding="async"
      />
    </BadgeLink>
  );
}
