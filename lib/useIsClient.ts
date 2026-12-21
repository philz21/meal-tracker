import { useSyncExternalStore } from "react";

// Nothing to subscribe to, since "am I in the browser?" never changes once true
function subscribe() {
    return () => {};
}


/**
 * Returns false on the server and true in the browser.
 * Lets components wait until localStorage is available before rendering.
 */
export function useIsClient() {
    return useSyncExternalStore(
        subscribe,
        () => true,   // value in the browser
        () => false   // value on the server
    );
}