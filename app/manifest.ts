// The web app manifest: tells phones how to install Calpal as an app.
// Next.js turns this into /manifest.webmanifest automatically.

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    return {
        id: "/",
        name: "Calpal",
        short_name: "Calpal",
        description: "Meal tracker and reminders for bulking and cutting",
        start_url: "/",
        display: "standalone",
        background_color: "#f5f5f4",
        theme_color: "#f5f5f4",
        icons: [
            { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
            { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
            { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
    };
}