"use client";

import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Providers } from "./Provider";
import CustomBreadcrumbs from "../Header/Breadcrumbs";
import AdminSidebar from "../Header/Sidebar/AdminSidebar";
import MobileAdminSidebar from "../Header/Sidebar/MobileAdminSidebar";
import { AuthGuard } from "@/hoc/AuthGuard";

const SIDEBAR_WIDTH = { open: 240, collapsed: 72 };

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const mobileRef = useRef<HTMLDivElement>(null);
  const desktopRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<(HTMLSpanElement | null)[]>([]);

  // Animate desktop sidebar + label opacity
  useGSAP(() => {
    if (!desktopRef.current) return;

    // Sidebar width
    gsap.to(desktopRef.current, {
      width: collapsed ? SIDEBAR_WIDTH.collapsed : SIDEBAR_WIDTH.open,
      duration: 0.3,
      ease: "power2.inOut",
    });

    // Label opacity
    gsap.to(labelsRef.current, {
      opacity: collapsed ? 0 : 1,
      duration: 0.3,
      ease: "power2.inOut",
      stagger: 0.05,
    });
  }, [collapsed]);

  // Animate mobile sidebar
  useGSAP(() => {
    if (!mobileRef.current) return;
    gsap.to(mobileRef.current, {
      x: mobileOpen ? 0 : -300,
      duration: 0.4,
      ease: "power3.inOut",
    });
  }, [mobileOpen]);

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-gray-200">
      {/* Desktop Sidebar */}
      <AdminSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed z-50 p-2 text-white rounded shadow active:bg-emerald-700 bg-emerald-500 right-4 top-4 md:hidden"
      >
        {mobileOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Sidebar */}
      <MobileAdminSidebar
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Content */}
      <main
        className={`flex-1 p-0 md:p-2 ${
          collapsed ? "md:ml-[72px]" : "md:ml-[240px]"
        } ml-0  transition-all duration-300`}
      >
        <CustomBreadcrumbs />
        <Providers>
          {" "}
          <AuthGuard> {children} </AuthGuard>
        </Providers>
      </main>
    </div>
  );
}
