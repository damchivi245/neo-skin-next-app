"use client";

import { ReactNode } from "react";
import SyncCart from "@/hooks/useAutoSyncCart";
import Navbar from "../Header/Navbar/navbar";
import Footer from "../Footer/Footer";
import { Providers } from "./Provider";

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <Providers>
      <div className="w-full">
        <Navbar />
      </div>
      <SyncCart />
      {children}
      <div className="mt-8">
        <Footer />
      </div>
    </Providers>
  );
}
