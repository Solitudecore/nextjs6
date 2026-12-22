export interface Mission {
    id: number;
    name: string;
    destination: string;
    date: string;
    status: "Active" | "Upcoming" | "Completed";
    progress: number;
    ship: string;
    crew: number[];
    description: string;
}

export interface Astronaut {
    id: number;
    name: string;
    country: string;
    role: string;
}

export interface Satellite {
    id: number;
    name: string;
    country: string;
    orbit: string;
    status: string;
}
