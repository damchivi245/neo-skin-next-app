import type { Metadata } from "next";
import { Oxygen, Fjalla_One } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Header/navbar";
import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "@/styles/theme";
import { Navigate } from "@/components/Header/navigate";
import Footer from "@/components/Footer/Footer";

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
        <ThemeProvider theme={theme}>
          <CssBaseline />

          <div className="w-full">
            <Navbar />
            <Navigate />
          </div>
          {children}
          <div className="mt-8">
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
