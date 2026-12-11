// Bottom navigation bar shown on every page.
// Highlights the tab for the page you're currently on.

"use client"

import { link } from "fs";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
    {href: "/", label: "Today" },
    {href: "/plan", label: "Plan" },
    {href: "/goals", label: "Goals" },
];

export default function BottomNav() {
    const pathname = usePathname();

    return (
        <nav aria-label="Main" className="fixed inset-x-0 bottom-0 border-t border-gray-200 bg-white">
            <ul className="mx-auto grid max-w-md grid-cols-3">
                {links.map((link) => {
                    const isActive = pathname === link.href;

                    return (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                aria-current={isActive ? "page" : undefined}
                                className={`flex min-h-16 items-center justify-center text-sm ${
                                    isActive ? "font-bold text-gray-900" : "text-gray-500"
                                }`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    )
}