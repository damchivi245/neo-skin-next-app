import type { Metadata } from "next";
import { Oxygen, Fjalla_One } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/Layout/ClientLayout";

const OxygenFont = Oxygen({
  variable: "--font-oxygen",
  subsets: ["latin"],
  weight: "400",
});

const FjallaOne = Fjalla_One({
  variable: "--font-fjalla-one",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Neoskin - Creative Design",
  description: "Making a difference in the world of design",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${OxygenFont.variable} ${FjallaOne.variable} font-fjalla-one font-medium antialiased`}
      >
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
