import { describe, expect, it } from "vitest";
import {
  averageSpend,
  isUnusualMonth,
  monthlySpend,
  totalSpend,
  unusualThreshold,
} from "@/lib/cafe-data";

describe("Verified café expense rules", () => {
  it("totals six months to ₹8,36,670", () => expect(totalSpend).toBe(836670));
  it("averages ₹1,39,445 per month", () => expect(averageSpend).toBe(139445));
  it("sets the +20% threshold to ₹1,67,334", () => expect(unusualThreshold).toBe(167334));
  it("flags only amounts strictly above the threshold", () => {
    expect(isUnusualMonth(167334)).toBe(false);
    expect(isUnusualMonth(167335)).toBe(true);
  });
  it("finds no unusual months in the sample", () =>
    expect(monthlySpend.filter((month) => isUnusualMonth(month.amount))).toHaveLength(0));
  it("finds August as the highest month at ₹1,46,940", () =>
    expect([...monthlySpend].sort((a, b) => b.amount - a.amount)[0]).toEqual({
      month: "Aug",
      amount: 146940,
    }));
  it("finds September as the lowest month at ₹1,32,890", () =>
    expect([...monthlySpend].sort((a, b) => a.amount - b.amount)[0]).toEqual({
      month: "Sep",
      amount: 132890,
    }));
});
