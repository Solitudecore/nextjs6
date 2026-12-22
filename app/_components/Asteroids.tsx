import { connection } from "next/server";
import { getAsteroids } from "@/lib/nasa";

export default async function Asteroids() {
    await connection();
    const date = new Date().toISOString().slice(0, 10);
    const asteroids = await getAsteroids(date);

    if (!asteroids)
        return <p>NASA data is temporarily unavailable. Try again later.</p>;
    if (!asteroids.length)
        return <p>No Earth approaches listed for {date} UTC.</p>;

    return (
        <>
            <p className="mb-4">
                {date} UTC · {asteroids.length} Earth approaches · Closest first
            </p>
            <div className="cards">
                {asteroids.map((item) => (
                    <article className="panel space-y-2" key={item.id}>
                        <h3>{item.name}</h3>
                        <p>Closest distance</p>
                        <strong className="text-xl text-cyan-300">
                            {Math.round(item.distance).toLocaleString("en-US")}{" "}
                            km
                        </strong>
                        <p>Relative speed · {item.speed.toFixed(2)} km/s</p>
                    </article>
                ))}
            </div>
        </>
    );
}
