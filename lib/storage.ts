// Everything to do with saving and loading data in the browser's localStorage.
// Other files never touch localStorage directly — they use the functions here.
// So if when we later move to a database, I only need to change this file.
import { PlannedMeal, Profile } from "./types";

// -------General helpers ------

/** Reads a value from localStorage and turns it back from text into data. */
function readJson<T>(key: string): T | null {
    try {
        const saved = localStorage.getItem(key);
        // localStorage only stores text, so convert it back into objects/arrays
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

/** Loads the saved meal plan, or null if it's never been edited. */
export function loadPlan() {
    return readJson<PlannedMeal[]>("meal-tracker:plan");
}

// Save meal plan.
export function savePlan(plan: PlannedMeal[]) {
    writeJson("meal-tracker:plan", plan)
}

// ---- Today's log: just the ids of meals eaten today. Resets daily. ----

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

// ---- Profile: your stats from the Goals page. Doesn't reset. ----
// Save the stats, not the targets — targets are always calculated
// from the stats, so the two can never get out of sync.

export function loadProfile() {
    return readJson<Profile>("meal-tracker:profile");
}

export function saveProfile(profile: Profile) {
    writeJson("meal-tracker:profile", profile);
}


