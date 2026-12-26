import { modeScript } from "@chrishayuk/hause/mode";
import type { Metadata } from "next";
import { Archivo, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./typography.css";
import "./catalogue-edition.css";
import "./home-edition.css";
import "./plain-edition.css";
import { Nav } from "@/components/Nav";
import { SiteFooter } from "@chrishayuk/hause/components/SiteFooter";
import { Analytics } from "@chrishayuk/hause/components/Analytics";
import { JsonLd } from "@chrishayuk/hause/components/JsonLd";
import { webSiteLd } from "@chrishayuk/hause/seo";
import { hauseDescription } from "@chrishayuk/hause/manifest";
import { buildNote } from "@/data/build";
import { FOOTER_GROUPS } from "@/data/navigation";

const archivo = Archivo({
 variable: "--font-archivo",
 subsets: ["latin"],
 weight: ["400", "500", "600"],
 style: ["normal", "italic"],
 display: "swap",
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	metadataBase: new URL("https://hause.design"),
	title: {
		default: "HAUSE — A Design System for AI",
		template: "%s — HAUSE",
	},
	// One record, every surface: the same sentence the README, package.json,
	// the footer and the citation abstract carry — see HAUSE_LINE in the manifest.
	description: hauseDescription(),
	alternates: { canonical: "/" },
	icons: { icon: "/favicon.svg" },
	openGraph: {
		type: "website",
		url: "https://hause.design",
		siteName: "HAUSE",
		title: "HAUSE — Semantic forms for AI interfaces",
		description: "AI shouldn’t make every meaning look the same. Give meaning a form.",
		images: [{
			url: "https://hause.design/og.png",
			width: 1735,
			height: 907,
			alt: "HAUSE — AI shouldn’t make every meaning look the same. Give meaning a form.",
		}],
	},
	twitter: {
		card: "summary_large_image",
		title: "HAUSE — Semantic forms for AI interfaces",
		description: "AI shouldn’t make every meaning look the same. Give meaning a form.",
		images: ["https://hause.design/og.png"],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" data-mode="dark" data-scroll-behavior="smooth" className={`${archivo.variable} ${geistMono.variable}`} suppressHydrationWarning>
			<head>
				<JsonLd
					data={webSiteLd({
						name: "HAUSE",
						url: "https://hause.design",
						description: hauseDescription(),
					})}
				/>
				{/* hause-mode must apply before paint — see HAUSE's DESIGN notes. */}
				<script
					// eslint-disable-next-line react/no-danger
					dangerouslySetInnerHTML={{
						__html: modeScript("dark"),
					}}
				/>
			</head>
			<body className="antialiased">
				<Analytics id="G-35LSQK48G5" />
				<a className="skip-link voice-evidence" href="#site-content">SKIP TO CONTENT</a>
				<Nav />
				<div id="site-content" tabIndex={-1}>{children}</div>
				<SiteFooter
					brand="HAUSE"
					tagline="React components that look like what they mean."
					note={`Nothing enters the library without a real page that needed it first.${buildNote()}`}
					groups={FOOTER_GROUPS}
				/>
				<div className="site-colophon">
					<div className="col-span-12 flex flex-wrap items-baseline justify-between gap-4">
						<p className="voice-evidence text-xs opacity-50">HAUSE · THE SPECIMEN BOOK / 2026</p>
						<p className="voice-evidence text-xs opacity-50 flex gap-6">
							<a href="https://github.com/chrishayuk/hause" className="hover:opacity-100">
								GITHUB →
							</a>
							<a href="https://vindex3.org" className="hover:opacity-100">
								VINDEX3.ORG →
							</a>
							<a href="https://knotrail.org" className="hover:opacity-100">
								KNOTRAIL.ORG →
							</a>
							<a href="https://chrishayuk.com" className="hover:opacity-100">
								CHRISHAYUK →
							</a>
						</p>
					</div>
				</div>
			</body>
		</html>
	);
}
