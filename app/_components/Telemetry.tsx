import { getTelemetry } from "@/lib/streaming-data";
import TelemetryClient from "./TelemetryClient";
import { connection } from "next/server";
export default async function Telemetry() {
    await connection();
    return <TelemetryClient data={getTelemetry()} />;
}
