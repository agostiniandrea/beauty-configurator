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

  it("renders the independent-product attribution as plain text, not a link", () => {
    renderWithIntl(<Footer />);
    expect(screen.getByText("independentProduct")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "independentProduct" })).not.toBeInTheDocument();
  });

  it("no longer renders the green-hosting badge, inclusion badge, or portfolio credit link", () => {
    renderWithIntl(<Footer />);
    expect(
      screen.queryByRole("link", { name: /This website runs on green hosting/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "inclusionBadgeAlt" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "portfolioCredit" })).not.toBeInTheDocument();
  });
});
