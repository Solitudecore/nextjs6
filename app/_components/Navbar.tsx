"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function Navbar() {
    const path = usePathname();
    return (
        <header className="border-b border-slate-800">
            <div className="wrap flex flex-wrap items-center justify-between gap-3 pt-4 lg:pt-0">
                <Link
                    className="flex items-center gap-2 text-xl font-bold"
                    href="/"
                >
                    <svg
                        width="36"
                        height="36"
                        viewBox="0 0 40 40"
                        fill="none"
                        stroke="#54dfff"
                        strokeWidth="2.5"
                    >
                        <circle cx="20" cy="20" r="12" />
                        <ellipse
                            cx="20"
                            cy="20"
                            rx="20"
                            ry="6"
                            transform="rotate(-36 20 20)"
                        />
                        <circle cx="33" cy="7" r="2" fill="white" />
                    </svg>
                    SpaceTrack
                </Link>
                <nav className="flex gap-6 overflow-x-auto">
                    {[
                        "Home",
                        "Missions",
                        "Astronauts",
                        "Satellites",
                        "Dashboard",
                        "About",
                    ].map((name) => {
                        const href =
                            name === "Home" ? "/" : "/" + name.toLowerCase();
                        return (
                            <Link
                                key={name}
                                href={href}
                                aria-current={
                                    path === href || path.startsWith(href + "/")
                                        ? "page"
                                        : undefined
                                }
                            >
                                {name}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
}
