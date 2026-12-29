import { screen } from "@testing-library/react";
import { renderWithIntl } from "../../test-utils/renderWithIntl";
import Footer from "../layout/Footer";

describe("Footer", () => {
  it("links to the accessibility statement alongside privacy and cookies", () => {
    renderWithIntl(<Footer />);
    expect(screen.getByRole("link", { name: "accessibility" })).toHaveAttribute(
      "href",
      "/accessibility",
    );
    expect(screen.getByRole("link", { name: "privacy" })).toHaveAttribute("href", "/privacy");
    expect(screen.getByRole("link", { name: "cookies" })).toHaveAttribute("href", "/cookies");
  });

  it("renders the Green Web and Everyone Is Welcome badges, unmodified and not hotlinked", () => {
    renderWithIntl(<Footer />);

    const greenWebLink = screen.getByRole("link", {
      name: /This website runs on green hosting/i,
    });
    expect(greenWebLink).toHaveAttribute(
      "href",
      "https://www.thegreenwebfoundation.org/green-web-check/?url=beauty-configurator.agostiniandrea.dev",
    );
    expect(greenWebLink).toHaveAttribute("target", "_blank");
    expect(greenWebLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(greenWebLink.querySelector("img")).toHaveAttribute(
      "src",
      "/assets/green-hosting-badge.png",
    );

    const inclusionLink = screen.getByRole("link", { name: "inclusionBadgeAlt" });
    expect(inclusionLink).toHaveAttribute("href", "https://everyoneiswelcome.club/");
    expect(inclusionLink.querySelector("img")).toHaveAttribute("src", "/everyone-is-welcome.svg");
  });

  it("credits the author's portfolio", () => {
    renderWithIntl(<Footer />);
    const credit = screen.getByRole("link", { name: "portfolioCredit" });
    expect(credit).toHaveAttribute("href", "https://agostiniandrea.dev");
    expect(credit).toHaveAttribute("target", "_blank");
  });
});
