"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Upload,
  Shield,
  Gamepad2,
  MousePointer,
} from "lucide-react";
import { Button } from "@mui/material";

const blogs = [
  {
    id: 1,
    title: "CREATE YOUR OWN",
    context: "Upload your images & create your own personalized skins.",
    image: "/images/creativity-ideas-design-thought-bubble-icon-concept.jpg",
    btn1: "Custom Skin",
    icon: Upload,
    gradient: "from-purple-600 to-pink-600",
    bgGradient: "from-purple-500/10 to-pink-500/10",
  },
  {
    id: 2,
    title: "PROTECTIVE CASES",
    context: "Protect your valuable devices with premium materials.",
    image: "/images/elegant-smartphone-composition.jpg",
    btn1: "Shop Cases",
    icon: Shield,
    gradient: "from-cyan-600 to-blue-600",
    bgGradient: "from-cyan-500/30 to-blue-500/30",
  },
  {
    id: 3,
    title: "GAMING SKINS",
    context: "Level up your gaming gear with epic designs.",
    image:
      "/images/view-illuminated-neon-gaming-desk-setup-with-3d-glasses.jpg",
    btn1: "Game Skins",
    icon: Gamepad2,
    gradient: "from-emerald-600 to-teal-600",
    bgGradient: "from-emerald-500/30 to-teal-500/30",
  },
  {
    id: 4,
    title: "MOUSEPADS",
    context: "Show off your passion while staying in the game.",
    image: "/images/top-view-white-keyboard-desk.jpg",
    btn1: "Shop Pads",
    icon: MousePointer,
    gradient: "from-orange-600 to-red-600",
    bgGradient: "from-orange-500/30 to-red-500/30",
  },
];

const BlogList = () => {
  return (
    <section className="relative px-4 py-16 overflow-hidden bg-gradient-to-br from-zinc-50 to-white">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute rounded-full top-20 left-10 w-72 h-72 bg-cyan-500/5 blur-3xl" />
        <div className="absolute rounded-full bottom-20 right-10 w-96 h-96 bg-emerald-500/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-gradient-to-r from-cyan-100 to-emerald-100"
          >
            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            <span className="text-sm font-semibold tracking-wider uppercase text-zinc-700">
              Trending Categories
            </span>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </motion.div>

          <h2 className="mb-4 text-4xl font-bold text-transparent md:text-6xl bg-clip-text bg-gradient-to-r from-zinc-800 via-zinc-600 to-zinc-800">
            Discover New
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-emerald-600">
              Trending
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-zinc-600">
            Explore our most popular categories and find the perfect skin for
            your device
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {blogs.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="relative group"
              >
                <div className="relative overflow-hidden transition-all duration-500 bg-white border shadow-lg rounded-2xl hover:shadow-2xl border-zinc-200/50">
                  {/* Background Gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />

                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="w-full h-full"
                    >
                      <Image
                        alt={item.title}
                        src={item.image || "/placeholder.svg"}
                        width={400}
                        height={300}
                        className="object-cover w-full h-full"
                      />
                    </motion.div>

                    {/* Overlay */}
                    <div className="absolute inset-0 transition-opacity duration-500 opacity-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:opacity-100" />

                    {/* Floating Icon */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                      viewport={{ once: true }}
                      className="absolute flex items-center justify-center w-12 h-12 rounded-full shadow-lg top-4 right-4 bg-white/90 backdrop-blur-sm"
                    >
                      <item.icon
                        className={`w-6 h-6 stroke-transparent bg-clip-text bg-gradient-to-r ${item.gradient}`}
                      />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="relative p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <motion.h3 className="mb-2 text-xl font-bold transition-all duration-300 text-zinc-800 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-600 group-hover:to-emerald-600">
                          {item.title}
                        </motion.h3>
                        <p className="mb-4 text-sm leading-relaxed text-zinc-600">
                          {item.context}
                        </p>
                      </div>
                    </div>

                    {/* Action Button */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        className={`w-full bg-gradient-to-r ${item.gradient} hover:shadow-lg hover:shadow-current/25 text-white font-semibold py-3 rounded-xl transition-all duration-300 group/btn`}
                      >
                        <span className="flex items-center justify-center gap-2 text-white">
                          {item.btn1}
                          <motion.div
                            animate={{ x: [0, 4, 0] }}
                            transition={{
                              duration: 1.5,
                              repeat: Number.POSITIVE_INFINITY,
                            }}
                          >
                            <ArrowRight className="w-4 h-4" />
                          </motion.div>
                        </span>
                      </Button>
                    </motion.div>

                    {/* Decorative Elements */}
                    <div className="absolute bottom-0 left-0 w-full h-1 transition-opacity duration-500 opacity-0 bg-gradient-to-r from-transparent via-current to-transparent group-hover:opacity-20" />
                  </div>

                  {/* Corner Accents */}
                  <div className="absolute top-0 left-0 w-8 h-8 transition-colors duration-500 border-t-2 border-l-2 border-cyan-400/0 group-hover:border-cyan-400/50 rounded-tl-2xl" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 transition-colors duration-500 border-b-2 border-r-2 border-emerald-400/0 group-hover:border-emerald-400/50 rounded-br-2xl" />
                </div>

                {/* Glow Effect */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500 -z-10`}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Button
            variant="outlined"
            size="large"
            className="px-8 py-3 font-semibold transition-all duration-300 border-2 rounded-full border-zinc-300 hover:border-cyan-500 text-zinc-700 hover:text-cyan-600 backdrop-blur-sm bg-white/50 hover:bg-white/80"
          >
            View All Categories
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogList;
