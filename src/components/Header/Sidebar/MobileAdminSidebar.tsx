"use client";

import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef } from "react";
import { LayoutDashboard, Package, ShoppingCart } from "lucide-react";
import { Button, Divider } from "@mui/material";
import { signOut } from "next-auth/react";

const links = [
  {
    label: "Overview",
    href: "/admin",
    icon: <LayoutDashboard size={20} />,
  },
  {
    label: "Dashboard",
    href: "/admin/dashboard",
    icon: <LayoutDashboard size={20} />,
  },
  {
    label: "Products",
    href: "/dashboard/products-detail",
    icon: <Package size={20} />,
  },
  {
    label: "Orders",
    href: "/dashboard/orders-detail",
    icon: <ShoppingCart size={20} />,
  },
];

export default function MobileAdminSidebar({
  mobileOpen,
  setMobileOpen,
}: {
  mobileOpen: boolean;
  setMobileOpen: (value: boolean) => void;
}) {
  const mobileRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!mobileRef.current) return;
    gsap.to(mobileRef.current, {
      x: mobileOpen ? 0 : -300,
      duration: 0.4,
      ease: "power3.inOut",
    });
  }, [mobileOpen]);

  return (
    <div
      ref={mobileRef}
      className="fixed top-0 left-0 z-40 flex flex-col justify-between w-64 h-full p-3 space-y-2 bg-white/60 backdrop-blur-md md:hidden"
    >
      <div className="spze-y-2">
        <h2 className="text-2xl font-bold text-emerald-600">
          NeoSkin Admin Panel
        </h2>
        <Divider />
      </div>
      <div className="flex flex-col justify-between h-full gap-4">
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

      <Button
        sx={{
          color: "white",
          backgroundColor: "#10b981",
          "&:hover": { backgroundColor: "#059669" },
        }}
        size="small"
        variant="contained"
        onClick={() => signOut()}
      >
        Sign out
      </Button>
    </div>
  );
}
