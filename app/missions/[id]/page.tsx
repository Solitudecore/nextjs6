import { notFound } from "next/navigation";
import { Suspense } from "react";
import { delay, getMission, getMissions, getAstronauts } from "@/lib/streaming-data";
import type { Mission } from "@/lib/data";
import Profiles from "@/app/_components/Profiles";
import MissionCard from "@/app/_components/MissionCard";
import SectionSkeleton from "@/app/_components/SectionSkeleton";

export async function generateStaticParams() {
    const { missions } = await getMissions();
    return missions.map(({ id }) => ({ id: String(id) }));
}

async function Crew({ mission }: { mission: Mission }) {
    await delay(800);
    const people = await getAstronauts();
    return (
        <Profiles items={people.filter((p) => mission.crew.includes(p.id))} />
    );
}

async function Updates({ mission }: { mission: Mission }) {
    await delay(1500);
    return (
        <div className="panel">
            <p>
                {mission.status === "Upcoming"
                    ? "Launch window confirmed for " + mission.date
                    : "Launch completed on " + mission.date}
            </p>
            <p>
                {mission.status === "Completed"
                    ? "Final report archived."
                    : mission.status === "Active"
                      ? mission.ship + " transmitted a navigation update."
                      : "Crew training scheduled."}
            </p>
        </div>
    );
}

async function Related({ mission }: { mission: Mission }) {
    await delay(2200);
    const { missions } = await getMissions();
    return (
        <div className="cards">
            {missions
                .filter(
                    (m) =>
                        m.id !== mission.id &&
                        (m.destination === mission.destination ||
                            m.status === mission.status),
                )
                .slice(0, 3)
                .map((m) => (
                    <MissionCard key={m.id} mission={m} />
                ))}
        </div>
    );
}

interface MissionPageProps {
    params: Promise<{ id: string }>;
}

export default function MissionPage({ params }: MissionPageProps) {
    return (
        <Suspense fallback={<SectionSkeleton rows={1} />}>
            <MissionDetails params={params} />
        </Suspense>
    );
}

async function MissionDetails({ params }: MissionPageProps) {
    const { id } = await params;
    const missionId = Number(id);
    if (!Number.isSafeInteger(missionId) || String(missionId) !== id) notFound();
    const mission = await getMission(missionId);
    if (!mission) notFound();
    return (
        <>
            <section className="panel space-y-4">
                <span className="label">
                    {mission.destination} · {mission.status}
                </span>
                <h1>{mission.name}</h1>
                <p>{mission.description}</p>
                <div>
                    Spacecraft · {mission.ship} / Launch · {mission.date}
                </div>
                <h3>Mission phases · {mission.progress}%</h3>
                <progress
                    max="100"
                    value={mission.progress}
                    aria-label="Progress"
                />
                <div className="flex justify-between text-sm">
                    {["Launch", "Transit", "Research", "Closeout"].map(
                        (stage, i) => (
                            <span
                                key={stage}
                                className={
                                    mission.progress > i * 25
                                        ? "text-cyan-300"
                                        : "text-slate-400"
                                }
                            >
                                {stage}
                            </span>
                        ),
                    )}
                </div>
            </section>
            <section>
                <h2>Crew</h2>
                <Suspense fallback={<SectionSkeleton />}>
                    <Crew mission={mission} />
                </Suspense>
            </section>
            <section>
                <h2>Updates</h2>
                <Suspense fallback={<SectionSkeleton />}>
                    <Updates mission={mission} />
                </Suspense>
            </section>
            <section>
                <h2>Related missions</h2>
                <Suspense fallback={<SectionSkeleton />}>
                    <Related mission={mission} />
                </Suspense>
            </section>
        </>
    );
}
