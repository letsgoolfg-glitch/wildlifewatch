import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "WildlifeWatch — Conservation Tracker", description: "Track wildlife sightings, earn conservation badges, protect endangered species." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}