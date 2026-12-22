"use client";
import { useState } from "react";
export default function ErrorDemo() {
    const [failed, setFailed] = useState(false);
    if (failed) throw new Error("Simulated mission failure");
    return (
        <button className="mt-4" onClick={() => setFailed(true)}>
            Simulate mission error
        </button>
    );
}
