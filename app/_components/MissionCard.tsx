import Link from "next/link";
import type { Mission } from "@/lib/data";
export default function MissionCard({ mission: m }: { mission: Mission }) {
    return (
        <article className="panel overflow-hidden !p-0">
            <div
                className="h-32 bg-cover bg-right"
                role="img"
                aria-label={m.destination}
                style={{ backgroundImage: "url(/" + m.destination + ".webp)" }}
            />
            <div className="space-y-3 p-5">
                <div className="flex items-center justify-between">
                    <h3>{m.name}</h3>
                    {m.status !== "Active" && (
                        <span className={"badge " + m.status}>● {m.status}</span>
                    )}
                </div>
                <p className="text-sm">
                    {m.destination} · {m.date}
                </p>
                <div className="flex items-center gap-3 text-sm">
                    <progress
                        aria-label="Mission progress"
                        max="100"
                        value={m.progress}
                    />
                    {m.progress}%
                </div>
                <Link className="more" href={"/missions/" + m.id}>
                    View Details →
                </Link>
            </div>
        </article>
    );
}
