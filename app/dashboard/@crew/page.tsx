import { Suspense } from "react";
import Astronauts from "@/app/_components/Astronauts";
import SectionSkeleton from "@/app/_components/SectionSkeleton";

export default function AstronautsPage() {
    return (
        <>
            <h2>Crew</h2>
            <Suspense fallback={<SectionSkeleton />}>
                <Astronauts />
            </Suspense>
        </>
    );
}
