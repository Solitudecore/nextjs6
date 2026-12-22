import { Suspense } from "react";
import SectionSkeleton from "@/app/_components/SectionSkeleton";
import Telemetry from "@/app/_components/Telemetry";

export default function Readings() {
    return (
        <>
            <h2>Telemetry readings</h2>
            <Suspense fallback={<SectionSkeleton rows={4} />}>
                <Telemetry />
            </Suspense>
        </>
    );
}
