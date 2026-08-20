import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Sneakify Studio — Premium Sneaker Customization",
  description:
    "Design your sole, define your style. Sneakify is the ultimate sneaker customization studio where you create one-of-a-kind kicks with our interactive 3D designer.",
  keywords: [
    "sneaker customization",
    "custom shoes",
    "shoe designer",
    "3D shoe builder",
    "premium sneakers",
    "Sneakify",
  ],
  openGraph: {
    title: "Sneakify Studio — Premium Sneaker Customization",
    description:
      "Design your sole, define your style. Create one-of-a-kind sneakers with our interactive 3D designer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="noise-overlay">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
