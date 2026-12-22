import { getActiveMissions } from "@/lib/streaming-data";
import MissionCard from "./MissionCard";
export default async function ActiveMissions() {
    const data = await getActiveMissions();
    return (
        <div className="cards">
            {data.map((m) => (
                <MissionCard key={m.id} mission={m} />
            ))}
        </div>
    );
}
