import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GMB Rank Tracker – Track Local Search Rankings Automatically",
  description: "Monitor Google My Business rankings across multiple locations and keywords. Get alerts on ranking drops with competitor analysis."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c1fd1d3e-cd40-46a2-93d7-e6981eaac2b3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
