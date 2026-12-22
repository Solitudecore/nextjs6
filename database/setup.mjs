import { DatabaseSync } from "node:sqlite";
import data from "./seed.json" with { type: "json" };

const db = new DatabaseSync("database/spacetrack.sqlite");

function createDatabase() {
    db.exec(`
        BEGIN IMMEDIATE;
        CREATE TABLE missions (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            destination TEXT NOT NULL,
            date TEXT NOT NULL,
            status TEXT NOT NULL CHECK(status IN ('Active','Upcoming','Completed')),
            progress INTEGER NOT NULL CHECK(progress BETWEEN 0 AND 100),
            ship TEXT NOT NULL,
            description TEXT NOT NULL
        );
        CREATE TABLE astronauts (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            country TEXT NOT NULL,
            role TEXT NOT NULL
        );
        CREATE TABLE satellites (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            country TEXT NOT NULL,
            orbit TEXT NOT NULL,
            status TEXT NOT NULL
        );
        CREATE TABLE mission_crew (
            mission_id INTEGER REFERENCES missions(id),
            astronaut_id INTEGER REFERENCES astronauts(id),
            PRIMARY KEY (mission_id, astronaut_id)
        ) WITHOUT ROWID;
    `);

    const astronaut = db.prepare("INSERT INTO astronauts VALUES (?, ?, ?, ?)");
    const satellite = db.prepare(
        "INSERT INTO satellites VALUES (?, ?, ?, ?, ?)",
    );
    const mission = db.prepare(
        "INSERT INTO missions VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    );
    const member = db.prepare("INSERT INTO mission_crew VALUES (?, ?)");

    for (const a of data.astronauts) {
        astronaut.run(a.id, a.name, a.country, a.role);
    }

    for (const s of data.satellites) {
        satellite.run(s.id, s.name, s.country, s.orbit, s.status);
    }

    for (const m of data.missions) {
        mission.run(
            m.id,
            m.name,
            m.destination,
            m.date,
            m.status,
            m.progress,
            m.ship,
            m.description,
        );
        for (const id of m.crew) {
            member.run(m.id, id);
        }
    }

    db.exec("PRAGMA user_version = 1; COMMIT;");
}

try {
    const version = db.prepare("PRAGMA user_version").get();
    if (version.user_version === 0) createDatabase();
} finally {
    db.close();
}
