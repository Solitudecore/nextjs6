"use client";
import { use } from "react";
export default function TelemetryClient({
    data,
}: {
    data: Promise<Record<string, string>>;
}) {
    const values = use(data);
    return (
        <div className="cards">
            {Object.entries(values).map(([name, value]) => (
                <div className="panel" key={name}>
                    <p>{name}</p>
                    <strong className="text-xl text-cyan-300">{value}</strong>
                </div>
            ))}
        </div>
    );
}
