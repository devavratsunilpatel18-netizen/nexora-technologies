import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AIAssistant } from "@/components/assistant/AIAssistant";

export const metadata: Metadata = {
  title: "NEXORA Technologies — Beyond the Limits of Imagination",
  description:
    "Futuristic technology and innovation company founded in 2024, Mumbai, India. Engineering advanced artificial intelligence, autonomous swarm systems, temporal data engines, and quantum resilience.",
  keywords: [
    "NEXORA Technologies",
    "Artificial Intelligence",
    "Neuromorphic Computing",
    "Autonomous Drone Swarms",
    "Interactive 3D WebGL",
    "Post-Quantum Cryptography",
    "Mumbai Technology Company",
  ],
  authors: [{ name: "NEXORA Technologies Engineering" }],
  openGraph: {
    title: "NEXORA Technologies — Beyond the Limits of Imagination",
    description:
      "Futuristic technology and innovation platform. Explore research projects, interactive 3D laboratory, and next-generation architectures.",
    url: "https://nexora.vercel.app",
    siteName: "NEXORA Technologies",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#050711] text-[#F5F7FF] antialiased selection:bg-cyan-500 selection:text-black">
        <Navbar />
        <main className="min-h-screen pt-20 flex flex-col">{children}</main>
        <AIAssistant />
        <Footer />
      </body>
    </html>
  );
}
