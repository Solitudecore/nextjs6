export default function SectionSkeleton({ rows = 3 }: { rows?: number }) {
    return (
        <div className="cards animate-pulse" role="status" aria-label="Loading">
            {Array.from({ length: rows }, (_, i) => (
                <div key={i} className="panel space-y-4">
                    <div className="h-12 rounded bg-slate-800" />
                    <div className="h-3 w-2/3 rounded bg-slate-700" />
                </div>
            ))}
        </div>
    );
}
