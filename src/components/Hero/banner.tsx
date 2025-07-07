"use client";

import { Button } from "@mui/material";
import { motion } from "framer-motion";
import { Smartphone, Laptop, Shield, Palette } from "lucide-react";
import Link from "next/link";

const Banner = () => {
  return (
    <section className="relative min-h-[85vh] bg-gradient-to-br from-black via-zinc-900 to-black overflow-hidden py-6">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute rounded-full top-20 left-10 w-72 h-72 bg-cyan-500/10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute rounded-full bottom-20 right-10 w-96 h-96 bg-emerald-500/10 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Circuit pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <defs>
            <pattern
              id="circuit"
              x="0"
              y="0"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path d="M10 0v5h5v5h-5v5h-5v-5H0v-5h5V0z" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit)" />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-[85vh] px-4">
        {/* Floating device icons */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-1/4 left-1/4"
            animate={{
              y: [-10, 10, -10],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <Smartphone className="w-8 h-8 text-cyan-400/30" />
          </motion.div>
          <motion.div
            className="absolute top-1/3 right-1/4"
            animate={{
              y: [10, -10, 10],
              rotate: [0, -5, 0],
            }}
            transition={{
              duration: 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <Laptop className="w-10 h-10 text-emerald-400/30" />
          </motion.div>
        </div>

        {/* Main heading with staggered animation */}
        <div className="mb-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <motion.div>
              <Shield className="w-8 h-8 text-cyan-400" />
            </motion.div>
            <span className="font-semibold tracking-wider text-cyan-400">
              PREMIUM PROTECTION
            </span>
            <motion.div>
              <Palette className="w-8 h-8 text-emerald-400" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative py-2"
          >
            <motion.h1
              className="text-6xl md:text-8xl lg:text-[140px] xl:text-[180px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-emerald-200 leading-none"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            >
              <motion.span
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                NEO
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-cyan-300"
              >
                SKIN
              </motion.span>
            </motion.h1>

            {/* Animated border with tech corners */}
            <motion.div
              className="absolute inset-0 border-2 rounded-lg border-zinc-700/50"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              style={{
                clipPath:
                  "polygon(0 10px, 10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px))",
              }}
            />

            {/* Glowing effect */}
            <motion.div
              className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 blur-xl"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />

            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-emerald-400"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-emerald-400"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400"></div>
          </motion.div>

          <motion.p
            className="max-w-2xl mx-auto mt-6 text-lg md:text-xl text-zinc-400"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            Transform your devices with premium skins. Protection meets style
            for laptops & phones.
          </motion.p>

          <motion.div
            className="flex items-center justify-center gap-8 mt-4 text-sm text-zinc-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
              <span>Bubble-Free Application</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <span>Residue-Free Removal</span>
            </div>
          </motion.div>
        </div>

        {/* Call to action buttons */}
        <motion.div
          className="flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href={"/products"}>
              <Button
                size="large"
                className="relative px-8 py-3 overflow-hidden font-semibold transition-all duration-300 rounded-full shadow-lg bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-700 hover:to-emerald-700 hover:shadow-xl"
              >
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
                <span className="relative z-10 flex items-center text-cyan-100">
                  Shop Skins
                </span>
              </Button>
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href={"/custom-product"}>
              <Button
                variant="outlined"
                size="large"
                className="relative px-8 py-3 font-semibold text-white bg-transparent rounded-full border-zinc-600 hover:bg-zinc-800 backdrop-blur-sm group"
              >
                <span className="flex items-center">
                  <Smartphone className="w-4 h-4 mr-2 group-hover:animate-pulse" />
                  Custom Design
                </span>
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Device categories */}
        <motion.div
          className="flex items-center gap-8 mt-12 text-zinc-400"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <motion.div
            className="flex flex-col items-center gap-2 transition-colors cursor-pointer hover:text-cyan-400"
            whileHover={{ scale: 1.1 }}
          >
            <Smartphone className="w-8 h-8" />
            <span className="text-sm font-medium">Phone Skins</span>
          </motion.div>
          <div className="w-px h-8 bg-zinc-700"></div>
          <motion.div
            className="flex flex-col items-center gap-2 transition-colors cursor-pointer hover:text-emerald-400"
            whileHover={{ scale: 1.1 }}
          >
            <Laptop className="w-8 h-8" />
            <span className="text-sm font-medium">Laptop Skins</span>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute transform -translate-x-1/2 bottom-8 left-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2 }}
        >
          <motion.div
            className="flex justify-center w-6 h-10 border-2 rounded-full border-zinc-600"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          >
            <motion.div
              className="w-1 h-3 mt-2 rounded-full bg-gradient-to-b from-cyan-400 to-emerald-400"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Banner;
