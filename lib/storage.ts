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

// Name of the event fired whenever we save something
const CHANGE_EVENT = "meal-tracker:change";

function writeJson(key: string, value: unknown) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        window.dispatchEvent(new Event(CHANGE_EVENT)); // tell any open pages to re-read
    } catch {
        // Storage unavailable, so skip saving
    }
}

export function subscribeToStorage(onChange: () => void) {
    window.addEventListener(CHANGE_EVENT, onChange);   // saves in this tab
    window.addEventListener("storage", onChange);     // saves in other tabs
    return () => {
        window.removeEventListener(CHANGE_EVENT, onChange);
        window.removeEventListener("storage", onChange);
    };
}

export function readRaw(key: string) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

// ----- Meal plan -----

export const PLAN_KEY = "meal-tracker:plan";
export const PROFILE_KEY = "meal-tracker:profile";

/** Loads the saved meal plan, or null if it's never been edited. */
export function loadPlan() {
    return readJson<PlannedMeal[]>(PLAN_KEY);
}

// Save meal plan.
export function savePlan(plan: PlannedMeal[]) {
    writeJson("meal-tracker:plan", plan)
}

// ---- Today's log: just the ids of meals eaten today. Resets daily. ----

export function todayLogKey() {
    const date = new Date().toLocaleDateString("en-CA");
    return `meal-tracker:log:${date}`;
}

export function saveLoggedIds(ids: string[]) {
    writeJson(todayLogKey(), ids);
}

// ---- Profile: your stats from the Goals page. Doesn't reset. ----
// Save the stats, not the targets — targets are always calculated
// from the stats, so the two can never get out of sync.

export function loadProfile() {
    return readJson<Profile>(PROFILE_KEY);
}

export function saveProfile(profile: Profile) {
    writeJson("meal-tracker:profile", profile);
}


