import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Emerson King — Computer Engineering",
  description:
    "Emerson King is a Computer Engineering student at the University of Miami, building at the intersection of software engineering, research, and AI.",
  openGraph: {
    title: "Emerson King — Computer Engineering",
    description:
      "Computer Engineering student at the University of Miami. Research Engineer, Full-Stack Developer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
