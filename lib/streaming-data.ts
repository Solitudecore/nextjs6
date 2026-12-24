import { connection } from "next/server";
import { cacheLife, cacheTag } from "next/cache";
import { readMission, readMissions, readAstronauts, readSatellites } from "./database";
export async function delay(ms: number) {
    await connection();
    await new Promise((resolve) => setTimeout(resolve, ms));
}
export async function getMissions() {
    "use cache";
    cacheLife("hours");
    cacheTag("missions");
    return { missions: readMissions(), updatedAt: new Date().toISOString() };
}

export async function getMission(id: number) {
    "use cache";
    cacheLife("hours");
    cacheTag("missions");
    return readMission(id);
}

export async function getAstronauts() {
    "use cache";
    cacheLife("days");
    cacheTag("astronauts");
    return readAstronauts();
}
export async function getActiveMissions() {
    await delay(2000);
    const { missions } = await getMissions();
    return missions.filter((m) => m.status === "Active");
}
export async function getCrew() {
    await delay(3000);
    return getAstronauts();
}
export async function getSatellites() {
    await delay(4000);
    return getSatelliteList();
}
export async function getSatelliteList() {
    "use cache";
    cacheLife("hours");
    cacheTag("satellites");
    return readSatellites();
}
export async function getTelemetry() {
    await delay(6000);
    return {
        Temperature: (18 + Math.random() * 6).toFixed(1) + " °C",
        Speed: Math.round(27500 + Math.random() * 300) + " km/h",
        Signal: Math.round(94 + Math.random() * 6) + "%",
        Energy: Math.round(75 + Math.random() * 20) + "%",
    };
}
