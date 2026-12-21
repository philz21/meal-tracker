import { useMemo, useSyncExternalStore } from "react";
import { readRaw, subscribeToStorage } from "./storage";

/**
 * Reads a saved value from localStorage and keeps it up to date.
 * The component re-renders automatically whenever it's saved again,
 * even if the page was asleep in the background.
 */

export function useStoredJson<T>(key: string, fallback: T): T {
    // The raw saved text. React re-reads it whenever subscribeToStorage fires.
    const raw = useSyncExternalStore(
        subscribeToStorage,
        () => readRaw(key), // in the browser: read localStorage
        () => null          // on the server: nothing saved
    );

    // Turn the text back into data, only when the text actually changes
    return useMemo(() => {
        if (raw === null) return fallback;
        try {
            return JSON.parse(raw) as T;
        } catch {
            return fallback;
        }
    }, [raw, fallback]);
}