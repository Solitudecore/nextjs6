import ActiveMissions from "@/app/_components/ActiveMissions";
import ErrorDemo from "../_components/ErrorDemo";
export default async function ActiveMissionsPage() {
    return (
        <>
            <h2 className="capitalize">missions</h2>
            <ActiveMissions />
            <ErrorDemo />
        </>
    );
}
