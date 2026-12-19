import type { Metadata } from "next";
import Navbar from "@/custom_components/Navbar";
import "@fontsource/barlow-semi-condensed/400.css";
import "@fontsource/barlow-semi-condensed/500.css";
import "@fontsource/barlow-semi-condensed/600.css";
import "@fontsource/barlow-semi-condensed/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Inventory",
  description: "Dashboard for managing products, prices and stock",
};

// Runs before the page is painted, so a saved dark theme does not flash white first.
const restoreTheme = `if (localStorage.getItem("theme") === "dark") document.documentElement.classList.add("dark");`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the script may add a class the server did not render.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body className="min-h-screen bg-floor text-neutral-900 dark:bg-asphalt dark:text-neutral-100">
        <Navbar />
        <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      </body>
    </html>
  );
}
