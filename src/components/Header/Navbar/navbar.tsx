"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { ShoppingCartIcon, UserIcon, MenuIcon, XIcon } from "lucide-react";
import NavLogo from "./NavLogo";
import SearchDrawer from "../Navigate/SearchDrawer";
import UserDrawer from "./UserDrawer";
import CartDrawer from "./CartDrawer";

export const userBtn = {
  btnColor: "primary",
  btnSize: "small",
  icon: <UserIcon />,
} as const;

export const cartBtn = {
  btnColor: "primary",
  btnSize: "small",
  icon: <ShoppingCartIcon />,
} as const;

const navItems = [
  { name: "Custom Design", href: "/products/custom-product" },
  { name: "Collections", href: "/products" },
  { name: "About Us", href: "/about" },
];

export default function Navbar() {
  const hasAnimated = useRef(false);
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!hasAnimated.current) {
      setShouldAnimate(true);
      hasAnimated.current = true;
    }
  }, []);

  return (
    <>
      {/* Desktop Navbar */}
      <motion.nav
        initial={shouldAnimate ? { y: -100, opacity: 0 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="sticky top-0 z-50 border-b shadow-sm bg-cyan-500/10 backdrop-blur-md border-zinc-200"
      >
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <NavLogo className="text-2xl font-bold text-transparent bg-gradient-to-r from-cyan-600 to-emerald-600 bg-clip-text" />
            </motion.div>

            {/* Desktop Navigation Links */}
            <div className="items-center hidden space-x-8 md:flex">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="relative font-medium transition-colors duration-200 text-zinc-700 hover:text-zinc-900 group"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  {item.name}
                  <motion.div
                    className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-600 to-emerald-600 group-hover:w-full transition-all duration-300"
                    layoutId="navbar-underline"
                  />
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 ">
              <SearchDrawer />
              <UserDrawer />
              <CartDrawer />
              <motion.button
                className="p-2 transition-colors rounded-lg md:hidden text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <AnimatePresence mode="wait">
                  {isMobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <XIcon className="w-6 h-6" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <MenuIcon className="w-6 h-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={shouldAnimate ? { y: -100, opacity: 0 } : false}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="bg-white border-b shadow-lg md:hidden border-zinc-200"
          >
            <div className="px-4 py-6 space-y-4">
              {/* Mobile Search */}

              {/* Mobile Navigation Links */}
              <div className="space-y-2">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    className="block px-4 py-3 font-medium transition-colors rounded-lg text-zinc-700 hover:text-zinc-900 hover:bg-zinc-50"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
