import "./globals.css";
import { Suspense } from "react";
import Navbar from "./_components/Navbar";
export const metadata = {
    title: "SpaceTrack | Mission Control",
    description: "Explore missions, crew and satellites.",
};
export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <Suspense
                    fallback={<header className="wrap py-5">SpaceTrack</header>}
                >
                    <Navbar />
                </Suspense>
                <main className="wrap space-y-8 py-8">{children}</main>
            </body>
        </html>
    );
}
