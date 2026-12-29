import { render } from "@testing-library/react";
import AnalyticsScripts from "../layout/AnalyticsScripts";

jest.mock("next/script", () => ({
  __esModule: true,
  default: ({
    children,
    strategy: _strategy,
    ...props
  }: React.ScriptHTMLAttributes<HTMLScriptElement> & { strategy?: string }) => (
    <script {...props}>{children}</script>
  ),
}));

describe("AnalyticsScripts", () => {
  it("renders nothing without consent, even with both IDs configured", () => {
    const { container } = render(
      <AnalyticsScripts gaId="G-TEST123" clarityId="clarity-test" hasConsent={false} />,
    );
    expect(container.querySelectorAll("script")).toHaveLength(0);
  });

  it("renders nothing with consent but no IDs configured", () => {
    const { container } = render(<AnalyticsScripts hasConsent />);
    expect(container.querySelectorAll("script")).toHaveLength(0);
  });

  it("renders GA4 and Clarity once both IDs are configured and consent is given", () => {
    const { container } = render(
      <AnalyticsScripts gaId="G-TEST123" clarityId="clarity-test" hasConsent />,
    );
    expect(
      container.querySelectorAll('script[src*="googletagmanager.com/gtag/js?id=G-TEST123"]'),
    ).toHaveLength(1);
    expect(container.querySelectorAll("#ga-init")).toHaveLength(1);
    expect(container.querySelector("#ga-init")?.textContent).toContain("G-TEST123");
    expect(container.querySelectorAll("#clarity-init")).toHaveLength(1);
    expect(container.querySelector("#clarity-init")?.textContent).toContain("clarity-test");
  });

  it("renders only GA4 when Clarity isn't configured", () => {
    const { container } = render(<AnalyticsScripts gaId="G-TEST123" hasConsent />);
    expect(container.querySelectorAll("#ga-init")).toHaveLength(1);
    expect(container.querySelectorAll("#clarity-init")).toHaveLength(0);
  });
});
