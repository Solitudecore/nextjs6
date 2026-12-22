import Profiles from "../_components/Profiles";
import { getAstronauts } from "@/lib/streaming-data";
export default async function AstronautsPage() {
    return (
        <section>
            <h1 className="mb-6 capitalize">astronauts</h1>
            <Profiles items={await getAstronauts()} />
        </section>
    );
}
