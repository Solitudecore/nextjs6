export default function AboutPage() {
    return (
        <article className="panel space-y-5">
            <h1>About SpaceTrack</h1>
            <p>
                SpaceTrack brings launch schedules, crew profiles and satellite
                status into one mission control center. All missions and sensor
                readings are simulated. The asteroid panel uses NASA’s NeoWs
                feed for the current UTC date.
            </p>
            <p>
                The catalog is cached. Live panels stream independently so you
                can explore missions while telemetry is still loading. Open
                Mission Control to compare parallel routes before and after a
                refresh.
            </p>
        </article>
    );
}
