"use client";

import { useEffect, useRef, useState } from "react";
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

const links = [
  {
    label: "Dashboard",
    href: "/admin/dashboard",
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

  // Mobile GSAP
  useEffect(() => {
    if (!mobileRef.current) return;
    gsap.to(mobileRef.current, {
      x: mobileOpen ? 0 : -300,
      duration: 0.4,
      ease: "power3.inOut",
    });
  }, [mobileOpen]);

  // Desktop collapse GSAP
  useEffect(() => {
    if (!desktopRef.current) return;
    gsap.to(desktopRef.current, {
      width: collapsed ? 72 : 240,
      duration: 0.3,
      ease: "power2.inOut",
    });
  }, [collapsed]);

  return (
    <div className="relative flex min-h-screen bg-gray-100">
      {/* Desktop Sidebar */}
      <div
        ref={desktopRef}
        className="flex-col hidden h-full px-4 py-6 transition-all duration-300 bg-white border-r shadow md:flex"
      >
        {/* Collapse Toggle */}
        <div className="flex items-center justify-between mb-8">
          {!collapsed && (
            <h2 className="text-xl font-bold text-emerald-600">Admin</h2>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-emerald-600"
          >
            {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>

        {/* Nav links */}
        <nav className="space-y-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 text-gray-700 hover:text-emerald-600"
            >
              {link.icon}
              {!collapsed && <span>{link.label}</span>}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed z-50 p-2 bg-white rounded shadow md:hidden top-4 left-4"
      >
        {mobileOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Sidebar */}
      <div
        ref={mobileRef}
        className="fixed top-0 left-0 z-40 w-64 h-full px-6 py-4 space-y-6 bg-white shadow md:hidden"
      >
        <h2 className="text-2xl font-bold text-emerald-600">Admin</h2>
        <nav className="space-y-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 text-gray-700 hover:text-emerald-600"
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
