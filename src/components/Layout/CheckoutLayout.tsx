"use client";

import { ReactNode, useState } from "react";
import { SessionProvider } from "next-auth/react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "@/styles/theme";
import { Toaster } from "sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import CheckoutSidebar from "../Header/Sidebar/CheckoutSidebar";

export default function CheckoutClientLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />

          <div className="relative w-full h-full font-oxygen">
            {/* Main content */}
            <main className="w-full  pr-0 lg:pr-[33rem]">{children}</main>
            {/* <main className="w-full ">{children}</main> */}
            {/* Sidebar mobile - overlay */}
          </div>
          {/* Sidebar desktop */}
          <aside className="hidden lg:block fixed right-0 top-0 md:w-[33rem] h-screen px-6 py-8 bg-zinc-100 border border-gray-400 text-black shadow-lg">
            <CheckoutSidebar />
          </aside>
        </ThemeProvider>

        <Toaster richColors expand={false} position="bottom-right" />
      </QueryClientProvider>
    </SessionProvider>
  );
}
