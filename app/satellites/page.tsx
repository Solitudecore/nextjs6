import Profiles from "../_components/Profiles";
import { getSatelliteList } from "@/lib/streaming-data";
export default async function SatelliteInfoPage() {
    return (
        <section>
            <h1 className="mb-6 capitalize">satellites</h1>
            <Profiles items={await getSatelliteList()} />
        </section>
    );
}
