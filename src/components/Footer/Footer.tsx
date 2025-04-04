"use client";

import React from "react";

const Footer = () => {
  return (
    <footer className="bg-custom text-white py-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        <div>
          <h3 className="text-lg font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Careers</li>
            <li>Blog</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Support</h3>
          <ul className="space-y-2 text-sm">
            <li>Help Center</li>
            <li>FAQs</li>
            <li>Shipping & Returns</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Stay Connected</h3>
          <p className="text-sm mb-2">Subscribe to our newsletter</p>
          <input
            type="email"
            placeholder="Email address"
            className="p-2 rounded text-black w-full mb-2"
          />
          <button className="bg-white text-black px-4 py-2 rounded text-sm font-semibold">
            Subscribe
          </button>
        </div>
      </div>

      <div className="text-center text-xs mt-10 border-t border-white/20 pt-4">
        © {new Date().getFullYear()} Your Company. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
