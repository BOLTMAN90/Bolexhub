import { describe, expect, it } from "vitest";

import { formatCurrency } from "@/lib/format/currency";

describe("formatCurrency", () => {
  it("formats positive values in USD", () => {
    expect(formatCurrency(125)).toBe("$125.00");
  });

  it("formats decimal values to 2 digits", () => {
    expect(formatCurrency(19.9)).toBe("$19.90");
  });
});
