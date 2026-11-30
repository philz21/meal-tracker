import { Meal } from "./types";

function todayKey() {
    const date = new Date().toLocaleDateString("en-CA");
    return `meal-tracker:${date}`;
}

export function loadMeals(): Meal[] | null {
    try {
        const saved = localStorage.getItem(todayKey());
        return saved ? (JSON.parse(saved) as Meal[]) : null;
    } catch {
        return null;
    }
}

export function saveMeals(meals: Meal[]) {
    try {
        localStorage.setItem(todayKey(), JSON.stringify(meals));
    } catch {
        // Storage is full or blocked (e.g. some private browsing modes), so skip saving
    }
}
