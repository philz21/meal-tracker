import { Meal, Profile } from "./types";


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

const PROFILE_KEY = "meal-tracker:profile";

export function loadProfile(): Profile | null {
    try {
        const saved = localStorage.getItem(PROFILE_KEY);
        return saved ? (JSON.parse(saved) as Profile) : null;
    } catch {
        return null
    }
}

export function saveProfile(profile: Profile) {
    try {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {
        // storage unavailable, skip saving
    }
}
