import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Steve Yoo — Senior Full-Stack Engineer",
  description: "Senior full-stack software engineer working with React, TypeScript, .NET and C#.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
