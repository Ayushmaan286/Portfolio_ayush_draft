import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ayushmaan Singh | Java Backend Developer",
  description:
    "Portfolio of Ayushmaan Singh — ABES-EC '27 CSE-DS. Java Backend Developer specializing in SQL, Kotlin, Android, and cloud technologies.",
  keywords: [
    "Ayushmaan Singh",
    "Java Developer",
    "Backend Developer",
    "Portfolio",
    "ABES Engineering College",
  ],
  authors: [{ name: "Ayushmaan Singh" }],
  openGraph: {
    title: "Ayushmaan Singh | Java Backend Developer",
    description:
      "Building robust backends & leading tech communities. Open to internships and backend development roles.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
