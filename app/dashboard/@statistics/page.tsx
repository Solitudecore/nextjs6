import { Suspense } from "react";
import Statistics from "@/app/_components/Statistics";
import SectionSkeleton from "@/app/_components/SectionSkeleton";
import { delay } from "@/lib/streaming-data";

async function DashboardStatistics() {
    await delay(600);
    return <Statistics />;
}

export default function StatisticsPage() {
    return (
        <>
            <h2>Statistics</h2>
            <Suspense fallback={<SectionSkeleton rows={4} />}>
                <DashboardStatistics />
            </Suspense>
        </>
    );
}
