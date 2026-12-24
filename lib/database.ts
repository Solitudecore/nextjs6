import "server-only";
import { DatabaseSync, type SQLOutputValue } from "node:sqlite";
import type { Mission, Astronaut, Satellite } from "./data";

const db = new DatabaseSync("database/spacetrack.sqlite", { readOnly: true });

const missionQuery = `
    SELECT missions.*, (
        SELECT json_group_array(astronaut_id)
        FROM mission_crew
        WHERE mission_id = missions.id
    ) AS crew
    FROM missions
`;

const allMissions = db.prepare(missionQuery + " ORDER BY id");
const missionById = db.prepare(missionQuery + " WHERE id = ?");

function toMission(row: Record<string, SQLOutputValue>): Mission {
    return {
        id: Number(row.id),
        name: String(row.name),
        destination: String(row.destination),
        date: String(row.date),
        status: row.status as Mission["status"],
        progress: Number(row.progress),
        ship: String(row.ship),
        description: String(row.description),
        crew: JSON.parse(String(row.crew)),
    };
}

export function readMissions(): Mission[] {
    return allMissions.all().map(toMission);
}

export function readMission(id: number): Mission | null {
    const row = missionById.get(id);
    return row ? toMission(row) : null;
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
