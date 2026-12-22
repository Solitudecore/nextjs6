import { getCrew } from "@/lib/streaming-data";
import Profiles from "./Profiles";
export default async function Astronauts() {
    const data = await getCrew();
    return <Profiles items={data} />;
}
