import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Nord & Bert | A Graphical Wordplay Adventure";
const description = "An unofficial graphical adaptation of Jeff O'Neill's 1987 Infocom wordplay game, Nord and Bert Couldn't Make Head or Tail of It.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://nord-and-bert.netlify.app"),
  title,
  description,
  applicationName: "Nord & Bert",
  creator: "OpenAI Codex",
  keywords: ["word game", "Nord and Bert", "Infocom", "puzzle game", "spoonerisms", "homophones"],
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "Nord & Bert",
    images: [{
      url: "/punster-cover-art.jpg",
      width: 1536,
      height: 1024,
      alt: "An illustrated Punster where a chocolate moose becomes mousse and locks become lox",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/punster-cover-art.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#171614",
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
