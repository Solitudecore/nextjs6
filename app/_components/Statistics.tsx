import Link from "next/link";
import {
    getMissions,
    getAstronauts,
    getSatelliteList,
} from "@/lib/streaming-data";
export default async function Statistics() {
    const [{ missions }, astronauts, satellites] = await Promise.all([
        getMissions(),
        getAstronauts(),
        getSatelliteList(),
    ]);
    return (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
                ["Total missions", missions.length, "missions"],
                [
                    "Active missions",
                    missions.filter((m) => m.status === "Active").length,
                    "missions",
                ],
                ["Astronauts", astronauts.length, "astronauts"],
                ["Satellites", satellites.length, "satellites"],
            ].map(([name, count, url], i) => (
                <Link
                    key={name}
                    className="panel flex items-center gap-4"
                    href={"/" + url}
                >
                    <svg
                        className="hidden sm:block text-cyan-300"
                        width="32"
                        height="32"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        viewBox="0 0 24 24"
                    >
                        <path
                            d={
                                [
                                    "M6 14Q10 3 21 3Q21 14 10 18ZM8 10L3 11L2 15L6 14M14 16L13 21L9 22L10 18M6 18L3 21M14 8L16 10",
                                    "M1 12H6L9 4L14 20L17 12H23",
                                    "M7 8a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M3 22Q3 15 12 15T21 22",
                                    "M7 12L12 7L17 12L12 17ZM3 7L7 3L10 6L6 10ZM14 18L18 14L21 17L17 21ZM3 14Q3 21 10 21",
                                ][i]
                            }
                        />
                    </svg>
                    <div>
                        <p className="text-sm">{name}</p>
                        <strong className="text-2xl">{count}</strong>
                    </div>
                </Link>
            ))}
        </div>
    );
}
