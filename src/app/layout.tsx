import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nehalshetty.vercel.app"),
  title: "Nehal Shetty | Portfolio - React.js & Full Stack Developer",
  description: "Professional portfolio of Nehal Shetty, React.js and MERN Stack Developer. Specializing in building high-performance, scalable, and responsive web applications with React, Next.js, TypeScript, and Node.js.",
  keywords: ["Nehal Shetty", "React Developer", "Next.js Developer", "Full Stack Developer", "Software Engineer Portfolio"],
  openGraph: {
    title: "Nehal Shetty | Portfolio - React.js & Full Stack Developer",
    description: "Professional portfolio of Nehal Shetty, React.js and MERN Stack Developer. Specializing in building high-performance, scalable, and responsive web applications.",
    url: "https://nehalshetty.vercel.app",
    siteName: "Nehal Shetty Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nehal Shetty Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nehal Shetty | Portfolio - React.js & Full Stack Developer",
    description: "React.js and MERN Stack Developer portfolio.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth`}
      suppressHydrationWarning={false}
    >
      <body className="min-h-full bg-slate-950 text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white" suppressHydrationWarning={false} data-gptw="">
        {children}
      </body>
    </html>
  );
}
