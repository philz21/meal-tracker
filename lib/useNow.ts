import { useEffect, useState } from "react";

/**
 * Custom hook that gives a component the current time and keeps it updated.
 * Returns null on the first render, because the server doesn't know the
 * user's time — the browser fills it in straight after the page loads.
 */

export function useNow(intervalMs = 60_000) {
    const [now, setNow] = useState<Date | null>(null);

    useEffect(() => {
        const update = () => setNow(new Date());

        // Set the time straight away, then keep updating it
        const first = setTimeout(update, 0);
        const timer = setInterval(update, intervalMs);

        // Cleanup: stop the timers when the component is removed,
        // otherwise they'd keep running in the background
        return () => {
            clearTimeout(first);
            clearInterval(timer);
        };
    }, [intervalMs]);

    return now;
}