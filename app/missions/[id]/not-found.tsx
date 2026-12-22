import Link from "next/link";
export default function NotFound() {
    return (
        <section>
            <h1>Mission not found</h1>
            <Link className="more" href="/missions">
                Back to missions
            </Link>
        </section>
    );
}
