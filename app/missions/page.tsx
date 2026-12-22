import { getMissions } from "@/lib/streaming-data";
import { updateTag } from "next/cache";
import MissionList from "./_components/MissionList";
async function refreshCatalog() {
    "use server";
    updateTag("missions");
}
export default async function MissionsPage() {
    const { missions, updatedAt } = await getMissions();
    return (
        <>
            <h1>Missions</h1>
            <form
                action={refreshCatalog}
                className="flex flex-wrap items-center gap-4"
            >
                <small>Catalog cached at {updatedAt}</small>
                <button>Refresh catalog</button>
            </form>
            <MissionList missions={missions} />
        </>
    );
}
