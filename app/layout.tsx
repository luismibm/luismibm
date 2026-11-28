import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist_Pixel } from "next/font/google";
import "./globals.css";

const geistPixel = Geist_Pixel({ subsets: ["latin"] });

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="es">
			<body
				className={`${geistPixel.className} bg-white text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100`}
			>
				<main className="mx-auto max-w-xl px-4 py-16 sm:py-24">{children}</main>
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
