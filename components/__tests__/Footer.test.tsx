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

  it("links only the author's name within the attribution sentence, with UTM attribution, in the same tab", () => {
    renderWithIntl(<Footer />);
    const link = screen.getByRole("link", { name: "independentProduct" });
    expect(link).toHaveAttribute(
      "href",
      "https://agostiniandrea.dev/?utm_source=beauty-configurator&utm_medium=referral&utm_campaign=footer_attribution",
    );
    expect(link).not.toHaveAttribute("target");
  });

  it("no longer renders the green-hosting badge, inclusion badge, or the old portfolio-credit link", () => {
    renderWithIntl(<Footer />);
    expect(
      screen.queryByRole("link", { name: /This website runs on green hosting/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "inclusionBadgeAlt" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "portfolioCredit" })).not.toBeInTheDocument();
  });
});
