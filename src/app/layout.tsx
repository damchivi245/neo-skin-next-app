import { Oxygen, Fjalla_One } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";

const OxygenFont = Oxygen({
  variable: "--font-oxygen",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const FjallaOne = Fjalla_One({
  variable: "--font-fjalla-one",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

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
        <Analytics />
        {children}
      </body>
    </html>
  );
}
