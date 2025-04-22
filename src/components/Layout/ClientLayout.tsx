"use client";

import { ReactNode } from "react";
import { SessionProvider } from "next-auth/react";
import { SessionProviderCustom } from "@/context/sessionContext";
import { CssBaseline, ThemeProvider } from "@mui/material";
import Navbar from "../Header/Navbar/navbar";
import { Navigate } from "../Header/Navigate/navigate";
import Footer from "../Footer/Footer";
import { Toaster } from "../ui/sonner";
import theme from "@/styles/theme";
import SyncCart from "@/hooks/useAutoSyncCart";

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <SessionProviderCustom>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <div className="w-full">
            <Navbar />
            <Navigate />
          </div>
          <SyncCart />
          {children}
          <div className="mt-8">
            <Footer />
          </div>
        </ThemeProvider>

        <Toaster richColors expand={false} position="bottom-right" />
      </SessionProviderCustom>
    </SessionProvider>
  );
}
