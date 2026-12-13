import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://khoiphamdev.vercel.app"),
  title: "Pham Hung Khoi | Front-End & Aspiring Full-Stack Developer",
  description:
    "2nd-year Information Technology student at HCMUS, 1st Prize at Fessior DevCamp 2026. Building accessible, high-quality web applications with React, Next.js, and TypeScript.",
  openGraph: {
    title: "Pham Hung Khoi | Front-End & Aspiring Full-Stack Developer",
    description:
      "2nd-year Information Technology student at HCMUS, 1st Prize at Fessior DevCamp 2026. Building accessible, high-quality web applications.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pham Hung Khoi | Portfolio",
    description:
      "2nd-year Information Technology student at HCMUS · Front-End & Aspiring Full-Stack Developer.",
  },
};

const themeInitScript = `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){var m=document.querySelector('meta[name="color-scheme"]');if(m)m.setAttribute("content",s);document.documentElement.classList.toggle("dark",s==="dark");}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="dark" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-foreground">
        {children}
      </body>
    </html>
  );
}
