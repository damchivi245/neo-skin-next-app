"use client";

import type React from "react";
import { useState } from "react";
import { motion } from "framer-motion";

import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  YoutubeIcon,
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  ArrowRightIcon,
} from "lucide-react";
import { Button, Input } from "@mui/material";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const footerLinks = {
    company: [
      { name: "About NeoSkin", href: "/about" },
      { name: "Our Story", href: "/story" },
      { name: "Careers", href: "/careers" },
      { name: "Press Kit", href: "/press" },
      { name: "Blog", href: "/blog" },
    ],
    products: [
      { name: "Phone Skins", href: "/phone-skins" },
      { name: "Laptop Skins", href: "/laptop-skins" },
      { name: "Custom Design", href: "/custom" },
      { name: "Gaming Skins", href: "/gaming" },
      { name: "Accessories", href: "/accessories" },
    ],
    support: [
      { name: "Help Center", href: "/help" },
      { name: "Installation Guide", href: "/installation" },
      { name: "Shipping & Returns", href: "/shipping" },
      { name: "Size Guide", href: "/sizing" },
      { name: "Contact Us", href: "/contact" },
    ],
    legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
      { name: "Warranty", href: "/warranty" },
    ],
  };

  const socialLinks = [
    {
      name: "Facebook",
      icon: FacebookIcon,
      href: "#",
      color: "hover:text-blue-400",
    },
    {
      name: "Twitter",
      icon: TwitterIcon,
      href: "#",
      color: "hover:text-sky-400",
    },
    {
      name: "Instagram",
      icon: InstagramIcon,
      href: "#",
      color: "hover:text-pink-400",
    },
    {
      name: "YouTube",
      icon: YoutubeIcon,
      href: "#",
      color: "hover:text-red-400",
    },
  ];

  return (
    <footer className="relative overflow-hidden text-white bg-gradient-to-br from-zinc-900 via-black to-zinc-900">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute rounded-full top-20 left-20 w-96 h-96 bg-cyan-500/20 blur-3xl" />
        <div className="absolute rounded-full bottom-20 right-20 w-80 h-80 bg-emerald-500/20 blur-3xl" />
      </div>

      {/* Circuit Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <defs>
            <pattern
              id="circuit-footer"
              x="0"
              y="0"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path d="M10 0v5h5v5h-5v5h-5v-5H0v-5h5V0z" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit-footer)" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="px-4 py-16 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-6">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6 lg:col-span-2"
            >
              <div>
                <motion.h2
                  className="mb-4 text-3xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  NEOSKIN
                </motion.h2>
                <p className="mb-6 leading-relaxed text-zinc-400">
                  Transform your devices with premium skins. We provide
                  high-quality protection and style for your laptops, phones,
                  and gaming gear.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-zinc-400">
                  <MailIcon className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm">hello@neoskin.com</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-400">
                  <PhoneIcon className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-400">
                  <MapPinIcon className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm">San Francisco, CA</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      className={`w-10 h-10 bg-zinc-800 hover:bg-zinc-700 rounded-full flex items-center justify-center transition-all duration-300 ${social.color}`}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <IconComponent className="w-4 h-4" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>

            {/* Links Sections */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-lg font-semibold text-white">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <a
                      href={link.href}
                      className="block py-1 text-sm transition-colors duration-200 text-zinc-400 hover:text-cyan-400"
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-lg font-semibold text-white">Products</h3>
              <ul className="space-y-3">
                {footerLinks.products.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <a
                      href={link.href}
                      className="block py-1 text-sm transition-colors duration-200 text-zinc-400 hover:text-emerald-400"
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-lg font-semibold text-white">Support</h3>
              <ul className="space-y-3">
                {footerLinks.support.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <a
                      href={link.href}
                      className="block py-1 text-sm transition-colors duration-200 text-zinc-400 hover:text-cyan-400"
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Newsletter Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-lg font-semibold text-white">
                Stay Connected
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                Subscribe to get updates on new products, exclusive offers, and
                design tips.
              </p>

              <form onSubmit={handleSubscribe} className="space-y-4">
                <div className="relative">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pr-12 text-white bg-zinc-800 border-zinc-700 placeholder:text-zinc-500 focus:border-cyan-500 focus:ring-cyan-500"
                    required
                  />
                  <MailIcon className="absolute w-4 h-4 transform -translate-y-1/2 right-3 top-1/2 text-zinc-500" />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="submit"
                    className="w-full py-3 font-semibold text-white transition-all duration-300 rounded-lg shadow-lg bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-700 hover:to-emerald-700 hover:shadow-xl"
                    disabled={isSubscribed}
                  >
                    {isSubscribed ? (
                      <span className="flex items-center justify-center gap-2">
                        ✓ Subscribed!
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Subscribe
                        <ArrowRightIcon className="w-4 h-4" />
                      </span>
                    )}
                  </Button>
                </motion.div>
              </form>

              {/* Legal Links */}
              <div className="pt-4 border-t border-zinc-800">
                <ul className="space-y-2">
                  {footerLinks.legal.map((link, index) => (
                    <motion.li
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <a
                        href={link.href}
                        className="block py-1 text-xs transition-colors duration-200 text-zinc-500 hover:text-zinc-400"
                      >
                        {link.name}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-8 border-t border-zinc-800"
        >
          <div className="px-4 mx-auto max-w-7xl">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div className="flex items-center gap-4 text-sm text-zinc-500">
                <span>
                  © {new Date().getFullYear()} NeoSkin Design. All rights
                  reserved.
                </span>
              </div>
              <div className="flex items-center gap-6 text-sm text-zinc-500">
                <span>Made with ❤️ for device lovers</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>All systems operational</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
