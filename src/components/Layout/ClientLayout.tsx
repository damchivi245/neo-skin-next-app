"use client";

import { ReactNode } from "react";
import SyncCart from "@/hooks/useAutoSyncCart";
import Navbar from "../Header/Navbar/navbar";
import { Navigate } from "../Header/Navigate/navigate";
import Footer from "../Footer/Footer";
import { Providers } from "./Provider";
import { AuthGuard } from "@/hoc/AuthGuard";

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <Providers>
      <AuthGuard>
        <div className="w-full">
          <Navbar />
          <Navigate />
        </div>
        <SyncCart />
        {children}
        <div className="mt-8">
          <Footer />
        </div>
      </AuthGuard>
    </Providers>
  );
}
