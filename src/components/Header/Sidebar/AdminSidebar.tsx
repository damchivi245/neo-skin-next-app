"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { signOut } from "next-auth/react";
import { Button } from "@mui/material";
import { FaSignOutAlt } from "react-icons/fa";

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

export default function AdminSidebar({
  collapsed,
  setCollapsed,
}: {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
}) {
  const desktopRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useGSAP(() => {
    if (!desktopRef.current) return;

    gsap.to(desktopRef.current, {
      width: collapsed ? SIDEBAR_WIDTH.collapsed : SIDEBAR_WIDTH.open,
      duration: 0.3,
      ease: "power2.inOut",
    });

    gsap.to(labelsRef.current, {
      opacity: collapsed ? 0 : 1,
      duration: 0.3,
      ease: "power2.inOut",
      stagger: 0.05,
    });
  }, [collapsed]);

  return (
    <div
      ref={desktopRef}
      className="fixed top-0 left-0 z-30 flex-col justify-between hidden h-screen px-4 py-6 overflow-hidden bg-white border-r shadow md:flex"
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
              <ChevronLeft size={26} />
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

      <Button
        size="small"
        sx={{
          color: "white",
          backgroundColor: "#10b981",
          "&:hover": { backgroundColor: "#059669" },
        }}
        variant="contained"
        onClick={() => signOut()}
      >
        {collapsed ? <FaSignOutAlt className="size-6" /> : " Sign out"}
      </Button>
    </div>
  );
}
