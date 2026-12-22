import "./globals.css";
import Boot from "./components/Boot";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const TITLE = "Pratik Jadhav — Software Engineer II (Frontend) | React, Next.js, TypeScript";
const DESC =
  "Frontend engineer in Pune, India with 4.4+ years building React.js and Next.js products across betting, casino, social, e-commerce and e-learning.";

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: TITLE,
    template: "%s | Pratik Jadhav",
  },
  description: DESC,
  applicationName: "Pratik Jadhav Portfolio",
  authors: [{ name: "Pratik Jadhav", url: SITE }],
  creator: "Pratik Jadhav",
  alternates: {
    canonical: "/",
    types: { "text/plain": [{ url: "/llms.txt", title: "Plain-text profile" }] },
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: SITE,
    siteName: "Pratik Jadhav — Frontend Engineer",
    title: TITLE,
    description: DESC,
    locale: "en_IN",
    firstName: "Pratik",
    lastName: "Jadhav",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
  },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport = {
  themeColor: "#0d0e10",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <body>
        <div id="boot" aria-hidden="true">
          <div className="boot-card">
            <span className="boot-spin" />
            <p id="boot-msg">Loading portfolio…</p>
            <div className="boot-bar"><i /></div>
            <p className="boot-slow">Taking longer than usual — your internet may be slow. Still loading…</p>
          </div>
        </div>
        <noscript>
          <style>{"#boot{display:none!important}"}</style>
        </noscript>
        <Boot />
        {children}
      </body>
    </html>
  );
}
