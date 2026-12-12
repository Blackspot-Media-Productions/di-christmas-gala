import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

// Display face from the original programme (subset: only the letters in "CHRISTMAS GALA").
const tanHarmoni = localFont({
  src: "./fonts/TanHarmoni-subset.woff2",
  variable: "--font-tan",
  display: "block",
});

export const metadata: Metadata = {
  title: "Christmas Gala Programme 2026 | Diaspora Insurance",
  description:
    "Diaspora Insurance Christmas Gala — Programme 2026, Saturday 12 December 2026. Celebrating our Journey, our People and our Future.",
};

export const viewport: Viewport = {
  themeColor: "#1f361c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${tanHarmoni.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
