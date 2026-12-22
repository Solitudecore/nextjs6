import { DatabaseSync } from "node:sqlite";
import type { Mission, Astronaut, Satellite } from "./data";

const db = new DatabaseSync("database/spacetrack.sqlite", { readOnly: true });

export function readMissions(): Mission[] {
    const rows = db
        .prepare(
            `
        SELECT missions.*, json_group_array(astronaut_id) FILTER (WHERE astronaut_id IS NOT NULL) AS crew
        FROM missions
        LEFT JOIN mission_crew ON missions.id = mission_crew.mission_id
        GROUP BY missions.id
        ORDER BY missions.id
    `,
        )
        .all();

    return rows.map((row) => ({
        id: Number(row.id),
        name: String(row.name),
        destination: String(row.destination),
        date: String(row.date),
        status: row.status as Mission["status"],
        progress: Number(row.progress),
        ship: String(row.ship),
        description: String(row.description),
        crew: JSON.parse(String(row.crew)),
    }));
}

export function readAstronauts(): Astronaut[] {
    return db
        .prepare("SELECT * FROM astronauts ORDER BY id")
        .all()
        .map((row) => ({
            id: Number(row.id),
            name: String(row.name),
            country: String(row.country),
            role: String(row.role),
        }));
}

export function readSatellites(): Satellite[] {
    return db
        .prepare("SELECT * FROM satellites ORDER BY id")
        .all()
        .map((row) => ({
            id: Number(row.id),
            name: String(row.name),
            country: String(row.country),
            orbit: String(row.orbit),
            status: String(row.status),
        }));
}
