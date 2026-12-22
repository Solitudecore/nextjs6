import Link from "next/link";
import { Suspense } from "react";
import { getMissions } from "@/lib/streaming-data";
import Statistics from "./_components/Statistics";
import SectionSkeleton from "./_components/SectionSkeleton";
import ActiveMissions from "./_components/ActiveMissions";
import Astronauts from "./_components/Astronauts";
import SatelliteInfo from "./_components/SatelliteInfo";
import Telemetry from "./_components/Telemetry";
export default async function HomePage() {
    const { missions } = await getMissions();
    const featured = missions[0];
    return (
        <>
            <section className="hero space-y-5">
                <Link href="/missions" className="label">
                    ✦ Featured mission
                </Link>
                <h1>{featured.name}</h1>
                <p className="max-w-sm !text-slate-200">
                    {featured.description}
                </p>
                <div className="flex gap-4 items-center">
                    <Link className="btn" href={"/missions/" + featured.id}>
                        View mission ↗
                    </Link>
                    <span className="badge">● {featured.status}</span>
                </div>
            </section>
            <Statistics />
            <section>
                <div className="flex justify-between items-baseline">
                    <h2>Active missions</h2>
                    <Link className="more" href="/missions">
                        View all →
                    </Link>
                </div>
                <Suspense fallback={<SectionSkeleton rows={4} />}>
                    <ActiveMissions />
                </Suspense>
            </section>
            <section>
                <div className="flex justify-between items-baseline">
                    <h2>Astronauts</h2>
                    <Link className="more" href="/astronauts">
                        View all →
                    </Link>
                </div>
                <Suspense fallback={<SectionSkeleton rows={3} />}>
                    <Astronauts />
                </Suspense>
            </section>
            <section>
                <div className="flex justify-between items-baseline">
                    <h2>Satellite status</h2>
                    <Link className="more" href="/satellites">
                        View all →
                    </Link>
                </div>
                <Suspense fallback={<SectionSkeleton rows={4} />}>
                    <SatelliteInfo />
                </Suspense>
            </section>
            <section>
                <div className="flex justify-between items-baseline">
                    <h2>Simulated telemetry</h2>
                    <Link className="more" href="/dashboard/telemetry">
                        View all →
                    </Link>
                </div>
                <Suspense fallback={<SectionSkeleton rows={4} />}>
                    <Telemetry />
                </Suspense>
            </section>
            <section>
                <h2>
                    <Link href="/missions">Upcoming launches →</Link>
                </h2>
                <div className="cards">
                    {missions
                        .filter((m) => m.status === "Upcoming")
                        .map((m) => (
                            <Link
                                className="panel"
                                key={m.id}
                                href={"/missions/" + m.id}
                            >
                                <span className="label">{m.date}</span>
                                <h3>{m.name}</h3>
                                <p>{m.destination}</p>
                            </Link>
                        ))}
                </div>
            </section>
        </>
    );
}
