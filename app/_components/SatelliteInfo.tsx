import { getSatellites } from "@/lib/streaming-data";
import Profiles from "./Profiles";
export default async function SatelliteInfo() {
    const data = await getSatellites();
    return <Profiles items={data} />;
}
