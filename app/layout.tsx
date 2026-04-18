import type { Metadata } from "next";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { AmbientBackground } from "@/components/motion/ambient-background";
import { buildMetadata } from "@/lib/metadata";

import "./globals.css";

export const metadata: Metadata = buildMetadata({
  title: "Premium Web Development Agency in Kuwait",
  description:
    "We build premium websites, booking systems, dashboards, and redesigns for Kuwait businesses that want to look sharper and convert more customers.",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full bg-background text-foreground antialiased">
        <AmbientBackground />
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
