"use client";
export default function SlotError({ reset }: { reset: () => void }) {
    return (
        <div className="panel" role="alert">
            <h2>Unable to load crew</h2>
            <button onClick={reset}>Try again</button>
        </div>
    );
}
