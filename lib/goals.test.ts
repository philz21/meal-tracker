import { describe, it, expect } from "vitest";
import { calculateTargets, defaultProfile } from "./goals";
import type { Profile } from "./types";

describe ("calculaeTargets", () => {
    it("it calculate the expected targets for the defualt profile", () => {
        // BMR = 10×117 + 6.25×203 − 5×22 + 5 = 2,333.75
        // Maintenance = 2,333.75 × 1.55 = 3,617.31
        // Target = 3,617.31 + 250 = 3,867.31 → rounded to nearest 50 = 3,850

        expect(calculateTargets(defaultProfile)).toEqual({
            calories: 3850,
            protein: 211,
            carbs: 511,
            fat: 107
        });
    });

    it("gives a faster pace exactly 250 more calories between each surplus", () => {
        const lean = calculateTargets({ ...defaultProfile, pace: "lean" });
        const steady = calculateTargets({ ...defaultProfile, pace: "steady" });
        expect(steady.calories - lean.calories).toBe(250);
    });

    it("gives a lower target for female than male with the same stats", () => {
        const male = calculateTargets({ ...defaultProfile, sex: "male" });
        const female = calculateTargets({ ...defaultProfile, sex: "female" });
        expect(female.calories).toBeLessThan(male.calories);
    });

    it("gives a higher target for more activity", () => {
        const light = calculateTargets({ ...defaultProfile, activity: "light" });
        const very = calculateTargets({ ...defaultProfile, activity: "very" });
        expect(very.calories).toBeGreaterThan(light.calories);
    });

    it("produces macros that add back up to roughly the calorie target", () => {
        const t = calculateTargets({ ...defaultProfile, weightKg: 95, pace: "fast"})
        const fromMacros = t.protein * 4 + t.carbs * 4 + t.fat * 9;
        
        //Allow small difference since each macro is rounded
        expect(Math.abs(fromMacros - t.calories)).toBeLessThanOrEqual(10);
    })
})