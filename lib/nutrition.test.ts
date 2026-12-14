import { describe, it, expect } from "vitest";
import { getTotals } from "./nutrition";
import type { Meal } from "./types";

function makeMeal(overrides: Partial<Meal>): Meal {
    return {
        id: "1",
        name: "Test meal",
        time: "12:00",
        logged: false,
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        ...overrides

    };
}

describe( "adds up only the logged meals", () => {
    it("adds up only the logged meals", () => {
        const meals = [
            makeMeal({ logged: true, calories: 800, protein: 40, carbs: 90, fat: 25 }),
            makeMeal({ logged: true, calories: 600, protein: 35, carbs: 70, fat: 20 }),
            makeMeal({ logged: false, calories: 900, protein: 50, carbs: 100, fat: 30 }),

        ];

        expect(getTotals(meals)).toEqual({ calories: 1400, protein: 75, carbs: 160, fat: 45});
    });

    it("returns all zeros when nothing is logged", () => {
        const meals = [makeMeal({ logged: false, calories: 500})];
        expect(getTotals(meals)).toEqual({ calories: 0, protein: 0, carbs: 0, fat: 0 })
    });

    it("returns all zeros for an empty list", () => {
        expect(getTotals([])).toEqual({ calories: 0, protein: 0, carbs: 0, fat: 0 })
    });
})
