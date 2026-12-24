// Runs before every page request. Clerk checks whether the visitor is
// signed in, and sends them to the sign-in page if not.

import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware(async (auth) => {
    await auth.protect(); // every page needs a signed-in user

});

export const config = {
    matcher: [
        // Skip Next.js internals and static files (icons, manifest, images)
        "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
        // Always run for API routes
        "/(api|trpc)(.*)",
        // Clerk's own routes
        "/__clerk/(.*)",
    ],
};