"use client";

import React, { useState } from "react";
import NavLogo from "./NavLogo";
import CustomBreadcrumbs from "../Breadcrumbs";
import CheckoutSidebar from "../Sidebar/CheckoutSidebar";
import { motion, AnimatePresence } from "framer-motion";

const CheckoutNavbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <section className="w-full space-y-2">
      <NavLogo className="text-3xl" />
      <CustomBreadcrumbs />

      {/* Toggle button - mobile only */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="text-sm font-bold text-center relative w-full bg-emerald-400 text-white lg:hidden p-2 space-y-2  rounded-sm "
      >
        Order Summary
      </button>
      <AnimatePresence mode="sync">
        {sidebarOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className=" bg-black/30"
              onClick={() => setSidebarOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              className="w-full h-full p-6 rounded-md shadow-lg bg-zinc-100 border border-zinc-400 mb-6"
              initial={{ y: "-10%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "10%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <CheckoutSidebar />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CheckoutNavbar;
