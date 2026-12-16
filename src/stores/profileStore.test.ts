import { beforeEach, describe, expect, it } from "vitest";
import { initialProfile, useProfileStore } from "./profileStore";

// The Vite-only glob registry resolves to an empty list under plain vitest, so we only test indicator logic here.
beforeEach(() => useProfileStore.setState(initialProfile()));

describe("profile store (indicators)", () => {
  it("buys an indicator once and deducts tokens", () => {
    const s = useProfileStore.getState();
    expect(s.buyIndicator("focus-garden")).toBe(true);
    expect(useProfileStore.getState().balance).toBe(1420 - 250);
    expect(useProfileStore.getState().buyIndicator("focus-garden")).toBe(false);
    expect(useProfileStore.getState().balance).toBe(1420 - 250);
  });
  it("refuses when balance is too low", () => {
    useProfileStore.setState({ balance: 10 });
    expect(useProfileStore.getState().buyIndicator("virtual-pet")).toBe(false);
  });
  it("only equips owned indicators", () => {
    useProfileStore.getState().equipIndicator("focus-flame");
    expect(useProfileStore.getState().equippedIndicator).toBe("pop-circle");
    useProfileStore.getState().equipIndicator("stamina-bar");
    expect(useProfileStore.getState().equippedIndicator).toBe("stamina-bar");
  });
});
