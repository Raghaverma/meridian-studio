import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Nav } from "../components/Nav";
import { ConnectionProvider } from "../lib/connection";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meridian Studio",
  description:
    "Local dashboard for provider health, costs, circuit states, failovers, replay timelines, and schema drift.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ConnectionProvider>
          <Nav />
          <main className="main">{children}</main>
        </ConnectionProvider>
      </body>
    </html>
  );
}
