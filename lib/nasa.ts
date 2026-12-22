import "server-only";
import { cacheLife } from "next/cache";

interface Asteroid {
    id: string;
    name: string;
    close_approach_data: {
        close_approach_date: string;
        orbiting_body: string;
        miss_distance: { kilometers: string };
        relative_velocity: { kilometers_per_second: string };
    }[];
}

export async function getAsteroids(date: string) {
    "use cache";
    cacheLife("hours");

    const url = new URL("https://api.nasa.gov/neo/rest/v1/feed");
    url.searchParams.set("start_date", date);
    url.searchParams.set("end_date", date);

    try {
        const response = await fetch(url, {
            headers: {
                "X-Api-Key": process.env.NASA_API_KEY?.trim() || "DEMO_KEY",
            },
            signal: AbortSignal.timeout(9000),
            redirect: "error",
        });

        if (!response.ok) throw new Error();

        const data = await response.json();
        const asteroids: Asteroid[] = data.near_earth_objects[date] ?? [];

        return asteroids
            .flatMap((asteroid) => {
                const approach = asteroid.close_approach_data.find(
                    (item) =>
                        item.orbiting_body === "Earth" &&
                        item.close_approach_date === date,
                );
                if (!approach) return [];

                return [
                    {
                        id: asteroid.id,
                        name: asteroid.name,
                        distance: Number(approach.miss_distance.kilometers),
                        speed: Number(
                            approach.relative_velocity.kilometers_per_second,
                        ),
                    },
                ];
            })
            .sort((a, b) => a.distance - b.distance);
    } catch {
        cacheLife("seconds");
        return null;
    }
}
