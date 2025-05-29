"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  LayoutDashboard,
  Package,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Providers } from "./Provider";
import CustomBreadcrumbs from "../Header/Breadcrumbs";
import { Divider } from "@mui/material";

const SIDEBAR_WIDTH = { open: 240, collapsed: 72 };

const links = [
  {
    label: "Overview",
    href: "/overview",
    icon: <LayoutDashboard size={20} />,
  },
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: <LayoutDashboard size={20} />,
  },
  { label: "Products", href: "/admin/products", icon: <Package size={20} /> },
  { label: "Orders", href: "/admin/orders", icon: <ShoppingCart size={20} /> },
];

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
      <div
        ref={desktopRef}
        className="fixed top-0 left-0 z-30 flex-col hidden h-screen px-4 py-6 overflow-hidden bg-white border-r shadow md:flex"
        style={{ width: SIDEBAR_WIDTH.open }}
      >
        {/* Collapse Toggle */}
        <div className="flex items-center justify-start w-full gap-3 p-1 mb-4 border rounded-full border-emerald-500">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-emerald-600"
          >
            {collapsed ? (
              <ChevronRight size={26} />
            ) : (
              <div className="flex items-center gap-2">
                <ChevronLeft size={26} />{" "}
                <span
                  className="transition-opacity"
                  style={{
                    opacity: collapsed ? 0 : 1,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                >
                  NeoSkin Admin
                </span>
              </div>
            )}
          </button>
        </div>

        {/* Nav links */}
        <nav className="space-y-1">
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 px-2 py-1 text-gray-700 transition-colors rounded-full hover:text-white hover:bg-emerald-600"
            >
              <span className="flex-shrink-0">{link.icon}</span>
              <span
                ref={(el) => {
                  labelsRef.current[i] = el;
                }}
                className="block transition-opacity"
                style={{ opacity: 1, whiteSpace: "nowrap", overflow: "hidden" }}
              >
                {link.label}
              </span>
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed z-50 p-2 text-white rounded shadow active:bg-emerald-700 bg-emerald-500 right-4 top-4 md:hidden"
      >
        {mobileOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Sidebar */}
      <div
        ref={mobileRef}
        className="fixed top-0 left-0 z-40 w-64 h-full p-3 space-y-2 bg-white/60 backdrop-blur-md md:hidden"
      >
        <h2 className="text-2xl font-bold text-emerald-600">
          NeoSkin Admin Panel
        </h2>
        <Divider />
        <nav className="mt-2 space-y-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-2 py-1 text-gray-700 transition-colors rounded-full active:text-white active:bg-emerald-800 hover:text-white hover:bg-emerald-600"
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <main
        className={`flex-1 p-0 md:p-2 ${
          collapsed ? "md:ml-[72px]" : "md:ml-[240px]"
        } ml-0  transition-all duration-300`}
      >
        <CustomBreadcrumbs />
        <Providers>{children}</Providers>
      </main>
    </div>
  );
}
