import { describe, expect, it } from "vitest";
import { estimateSetCalories } from "./calories";

describe("estimateSetCalories", () => {
  it("uses the actual seconds held for a Timed Exercise", () => {
    // 4 MET × 70 kg × (45 s / 3600) = 3.5
    expect(estimateSetCalories(4, 70, { kind: "timed", seconds: 45 })).toBe(
      3.5,
    );
  });
});
