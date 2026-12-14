import { describe, it, expect } from "vitest";
import { timeToMinutes, getNextMeal, formatDuration } from "./schedule";
import type { Meal } from "./types";

// Helper: builds a meal with sensible defaults, so each test only
// has to mention the fields it cares about

function makeMeal(overrides: Partial<Meal>): Meal {
    return {
        id: "1",
        name: "Test meal",
        time: "12:00",
        logged: false,
        calories: 500,
        protein: 30,
        carbs: 50,
        fat: 15,
        ...overrides

    };
}

describe("timeToMinutes", () => {
    it("converts time to minutes since midnight", () => {
        expect(timeToMinutes("16:30")).toBe(990);
    });

    it("handles midnight", () => {
        expect(timeToMinutes("00:00")).toBe(0);
    });

    it("handles last minute of the day", () => {
        expect(timeToMinutes("23:59")).toBe(1439);
    });
});

describe("getNextMeal", () => {
    it("return the first meal that isn't logged", () => {
        const meals = [
            makeMeal({ id: "1", logged: true }),
            makeMeal({ id: "2", logged: false }),
            makeMeal({ id: "3", logged: false }),
        ];
        expect(getNextMeal(meals)?.id).toBe("2");
    });

    it("return null when every meal is logged", () => {
        const meals = [makeMeal({ id: "1", logged: true }), makeMeal({ id: "2", logged: true})];
        expect(getNextMeal(meals)).toBeNull();
    });

    it("returns null when there are no meals", () => {
        expect(getNextMeal([])).toBeNull();
    });
});

describe("formatDuration", () => {
    it("shows hours and minutes", () => {
        expect(formatDuration(80)).toBe("1h 20m");
    });

    it("shows only minutes when under a hour", () => {
        expect(formatDuration(59)).toBe("59m");
    });
    
    it("shows 0m for zero", () => {
        expect(formatDuration(0)).toBe("0m");
    });
});

