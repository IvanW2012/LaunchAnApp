import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LaunchAnApp",
  description: "A modern Next.js application with TailwindCSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
