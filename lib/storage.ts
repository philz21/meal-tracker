import { write } from "fs";
import { PlannedMeal, Profile } from "./types";

// -------General helpers ------

function readJson<T>(key: string): T | null {
    try {
        const saved = localStorage.getItem(key);
        return saved ? (JSON.parse(saved) as T) : null;
    } catch {
        return null;
    }
}

function writeJson(key: string, value: unknown) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Storage unavailable, so skip saving
    }
}

// ----- Meal plan -----

export function loadPlan() {
    return readJson<PlannedMeal[]>("meal-tracker:plan");
}

export function savePlan(plan: PlannedMeal[]) {
    writeJson("meal-tracker:plan", plan)
}

// ---- Today's log ----

function todayLogKey() {
    const date = new Date().toLocaleDateString("en-CA");
    return `meal-tracker:log:${date}`;
}

export function loadLoggedIds() {
    return readJson<string[]>(todayLogKey()) ?? [];
}

export function saveLoggedIds(ids: string[]) {
    writeJson(todayLogKey(), ids);
}

// ---- Profile ----

export function loadProfile() {
    return readJson<Profile>("meal-tracker:profile");
}

export function saveProfile(profile: Profile) {
    writeJson("meal-tracker:profile", profile);
}


