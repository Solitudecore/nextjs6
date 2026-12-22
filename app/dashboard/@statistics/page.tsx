import Statistics from "@/app/_components/Statistics";
import { delay } from "@/lib/streaming-data";
export default async function StatisticsPage() {
    await delay(600);
    return (
        <>
            <h2 className="capitalize">statistics</h2>
            <Statistics />
        </>
    );
}
