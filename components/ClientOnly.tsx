// Shows its children only in the browser. On the server (and for the first
// moment in the browser) it shows the fallback instead, e.g. "Loading…".
// Used around components that read localStorage when they first appear.

"use client";

import type { ReactNode } from "react";
import { useIsClient } from "@/lib/useIsClient";

type ClientOnlyProps = {
    children: ReactNode;  // what to show once in the browser
    fallback?: ReactNode;  // what to show until then
};

export default function ClientOnly({ children, fallback = null}: ClientOnlyProps) {
    const isClient = useIsClient();
    return isClient ? children : fallback

}