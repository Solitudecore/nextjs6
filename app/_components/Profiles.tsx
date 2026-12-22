import type { Astronaut, Satellite } from "@/lib/data";
export default function Profiles({
    items,
}: {
    items: Astronaut[] | Satellite[];
}) {
    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
                <article
                    key={item.id}
                    className="panel flex items-center gap-4"
                >
                    <span className="rounded-full bg-sky-950 p-3 font-mono text-cyan-300">
                        {"role" in item
                            ? item.name.split(" ").map((n) => n[0])
                            : "◈"}
                    </span>
                    <div>
                        <h3>{item.name}</h3>
                        <p className="text-sm">
                            {item.country} ·{" "}
                            {"role" in item ? item.role : item.orbit}
                        </p>
                    </div>
                    {"status" in item && (
                        <span className={"badge ml-auto " + item.status}>
                            {item.status}
                        </span>
                    )}
                </article>
            ))}
        </div>
    );
}
