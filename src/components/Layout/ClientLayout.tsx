"use client";

import { ReactNode, useState } from "react";
import { SessionProvider } from "next-auth/react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "@/styles/theme";
import SyncCart from "@/hooks/useAutoSyncCart";
import Navbar from "../Header/Navbar/navbar";
import { Navigate } from "../Header/Navigate/navigate";
import Footer from "../Footer/Footer";
import { Toaster } from "sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function ClientLayout({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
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
      </QueryClientProvider>
    </SessionProvider>
  );
}
