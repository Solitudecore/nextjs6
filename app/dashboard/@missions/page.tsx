import { Suspense } from "react";
import ActiveMissions from "@/app/_components/ActiveMissions";
import SectionSkeleton from "@/app/_components/SectionSkeleton";
import ErrorDemo from "../_components/ErrorDemo";

export default function ActiveMissionsPage() {
    return (
        <>
            <h2>Missions</h2>
            <Suspense fallback={<SectionSkeleton rows={4} />}>
                <ActiveMissions />
            </Suspense>
            <ErrorDemo />
        </>
    );
}
