import type { Metadata } from "next";
import { Poppins, Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/header/Header";
import { cn } from "@/components/lib/utils";
import Footer from "@/components/footer/Footer";
import FixedSideWidgets from "@/components/home/common/FixedSideWidgets";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Rlaarlo RC Cars & RC Trucks - Awesome Budget RC Cars for All",
  description: "Rlaarlo RC Cars & RC Trucks",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={poppins.className}>
        <Header/>
        {children}
        <Footer/>
        <FixedSideWidgets/>
      </body>
    </html>
  );
}