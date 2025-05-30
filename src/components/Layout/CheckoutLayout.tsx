"use client";

import { ReactNode } from "react";
import CheckoutSidebar from "../Header/Sidebar/CheckoutSidebar";
import { Providers } from "./Provider";
import { AuthGuard } from "@/hoc/AuthGuard";

export default function CheckoutClientLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Providers>
      <AuthGuard>
        <div className="relative w-full h-full font-oxygen">
          {/* Main content */}
          <main className="w-full  pr-0 lg:pr-[33rem]">{children}</main>
          {/* Sidebar mobile - overlay */}
        </div>
        {/* Sidebar desktop */}
        <aside className="hidden lg:block fixed right-0 top-0 md:w-[33rem] h-screen px-6 py-8 bg-zinc-100 border border-gray-400 text-black shadow-lg">
          <CheckoutSidebar />
        </aside>
      </AuthGuard>
    </Providers>
  );
}
