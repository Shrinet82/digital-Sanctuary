import type { Metadata } from "next";
import "./globals.css";
import { TzCookie } from "@/components/TzCookie";

export const metadata: Metadata = {
  title: "Digital Sanctuary",
  description:
    "One calm home for anxiety, low mood, ADHD, and substance use. Education and skills-practice, not diagnosis or treatment.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <TzCookie />
        {children}
      </body>
    </html>
  );
}
