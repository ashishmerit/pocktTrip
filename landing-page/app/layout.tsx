import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PocketTrip — Make room for the good parts",
    template: "%s | PocketTrip",
  },
  description:
    "A thoughtful little trip planner. Keep your dates and daily plans together, then make room for the moments in between.",
  applicationName: "PocketTrip",
  openGraph: {
    title: "PocketTrip — Make room for the good parts",
    description: "A thoughtful little trip planner for your next getaway.",
    type: "website",
    siteName: "PocketTrip",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
