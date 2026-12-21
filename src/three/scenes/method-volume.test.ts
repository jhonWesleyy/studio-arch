import { describe, expect, it } from "vitest";
import { sampleMethodVolume } from "./method-volume";

describe("volume do Método", () => {
  it("usa só o pôster quando há menos de três etapas", () => {
    expect(sampleMethodVolume(2, 0.5)).toBeNull();
  });

  it("percorre massa, subdivisão, recuos, coberturas e volume final em cinco etapas", () => {
    const states = [0, 0.25, 0.5, 0.75, 1].map((progress) => sampleMethodVolume(5, progress));
    expect(new Set(states.map((value) => JSON.stringify(value))).size).toBe(5);
    expect(states[2]?.find(({ id }) => id === "roof")?.size).toEqual([0, 0, 0]);
    expect(states[3]?.find(({ id }) => id === "roof")?.size[1]).toBeGreaterThan(0);
  });

  it("seleciona massa, recuos e estado final em três etapas", () => {
    for (const progress of [0, 0.5, 1]) {
      expect(sampleMethodVolume(3, progress)).toEqual(sampleMethodVolume(5, progress));
    }
    expect(sampleMethodVolume(3, 0.25)).not.toEqual(sampleMethodVolume(5, 0.25));
  });

  it.each([3, 5])("interpola os volumes com pegada fixa em %i etapas", (stepCount) => {
    const initial = sampleMethodVolume(stepCount, 0);
    const final = sampleMethodVolume(stepCount, 1);
    const beforeRoof = sampleMethodVolume(stepCount, 0.75 - 0.00001);
    const afterRoof = sampleMethodVolume(stepCount, 0.75 + 0.00001);
    expect(final?.[0]).toEqual(initial?.[0]);
    expect(beforeRoof?.find(({ id }) => id === "roof")?.size[1]).toBeCloseTo(
      afterRoof?.find(({ id }) => id === "roof")?.size[1] ?? NaN,
      4,
    );
  });
});
