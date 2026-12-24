import Link from "next/link";
import { Suspense } from "react";
import { getMissions } from "@/lib/streaming-data";
import Statistics from "./_components/Statistics";
import SectionSkeleton from "./_components/SectionSkeleton";
import ActiveMissions from "./_components/ActiveMissions";
import Astronauts from "./_components/Astronauts";
import SatelliteInfo from "./_components/SatelliteInfo";
import Asteroids from "./_components/Asteroids";
import Telemetry from "./_components/Telemetry";

interface HomeSectionProps {
    title: string;
    href: string;
    rows: number;
    children: React.ReactNode;
}

function HomeSection({ title, href, rows, children }: HomeSectionProps) {
    return (
        <section>
            <div className="flex flex-wrap items-baseline justify-between">
                <h2>{title}</h2>
                <Link className="more" href={href}>
                    {href.startsWith("https:") ? "NASA NeoWs ↗" : "View all →"}
                </Link>
            </div>
            <Suspense fallback={<SectionSkeleton rows={rows} />}>
                {children}
            </Suspense>
        </section>
    );
}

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
                    {featured.status !== "Active" && (
                        <span className={"badge " + featured.status}>● {featured.status}</span>
                    )}
                </div>
            </section>
            <Statistics />
            <HomeSection
                title="Near-Earth asteroids"
                href="https://api.nasa.gov/"
                rows={4}
            >
                <Asteroids />
            </HomeSection>
            <HomeSection title="Active missions" href="/missions" rows={4}>
                <ActiveMissions />
            </HomeSection>
            <HomeSection title="Astronauts" href="/astronauts" rows={3}>
                <Astronauts />
            </HomeSection>
            <HomeSection title="Satellite status" href="/satellites" rows={4}>
                <SatelliteInfo />
            </HomeSection>
            <HomeSection
                title="Simulated telemetry"
                href="/dashboard/telemetry"
                rows={4}
            >
                <Telemetry />
            </HomeSection>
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
