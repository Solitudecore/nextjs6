import Link from "next/link";
import type { ReactNode } from "react";
interface DashboardLayoutProps {
    children: ReactNode;
    missions: ReactNode;
    crew: ReactNode;
    statistics: ReactNode;
}
export default function DashboardLayout({
    children,
    missions,
    crew,
    statistics,
}: DashboardLayoutProps) {
    return (
        <>
            <h1>Mission Control</h1>
            <div className="flex gap-4">
                <Link className="btn" href="/dashboard">
                    Overview
                </Link>
                <Link className="btn" href="/dashboard/telemetry">
                    Telemetry
                </Link>
            </div>
            {children}
            <section>{statistics}</section>
            <section>{missions}</section>
            <section>{crew}</section>
        </>
    );
}
