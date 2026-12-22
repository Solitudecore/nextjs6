"use client";
import { useState } from "react";
import type { Mission } from "@/lib/data";
import MissionCard from "@/app/_components/MissionCard";
export default function MissionList({ missions }: { missions: Mission[] }) {
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("All");
    const [order, setOrder] = useState("Newest");
    const results = missions
        .filter(
            (m) =>
                m.name.toLowerCase().includes(query.trim().toLowerCase()) &&
                (status === "All" || m.status === status),
        )
        .sort((a, b) =>
            order === "Newest"
                ? b.date.localeCompare(a.date)
                : a.date.localeCompare(b.date),
        );
    return (
        <>
            <div className="flex flex-wrap gap-3">
                <input
                    className="grow"
                    placeholder="Search missions"
                    aria-label="Search missions"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <select
                    aria-label="Status"
                    onChange={(e) => setStatus(e.target.value)}
                >
                    {["All", "Active", "Upcoming", "Completed"].map((s) => (
                        <option key={s}>{s}</option>
                    ))}
                </select>
                <select
                    aria-label="Date order"
                    onChange={(e) => setOrder(e.target.value)}
                >
                    <option>Newest</option>
                    <option>Oldest</option>
                </select>
            </div>
            <div className="cards">
                {results.map((m) => (
                    <MissionCard key={m.id} mission={m} />
                ))}
                {!results.length && <p>No missions found.</p>}
            </div>
        </>
    );
}
