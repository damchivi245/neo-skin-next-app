"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-title", {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-title",
          start: "top 80%",
        },
      });

      gsap.from(".about-paragraph", {
        y: 30,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: ".about-paragraph",
          start: "top 85%",
        },
      });

      gsap.utils.toArray(".about-section").forEach((el, i) => {
        gsap.from(el as Element, {
          x: i % 2 === 0 ? 100 : -100,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el as Element,
            start: "top 85%",
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen px-4 py-16 bg-gradient-to-br from-white via-emerald-50 to-white md:px-20"
    >
      <div className="max-w-6xl mx-auto space-y-14">
        <h1 className="text-5xl font-extrabold text-center text-emerald-600 about-title">
          About Us
        </h1>

        <p className="max-w-3xl mx-auto text-xl text-center text-gray-700 about-paragraph">
          We specialize in premium, personalized accessories – from sleek laptop
          skins to eye-catching controller wraps and custom mousepads.
        </p>

        <div className="grid gap-12 md:grid-cols-2">
          <section className="space-y-4 about-section">
            <h2 className="text-3xl font-semibold text-gray-800">
              Vision & Mission
            </h2>
            <p className="text-lg leading-relaxed text-gray-700">
              To become the leading destination for custom tech gear in Vietnam.
              We aim to deliver not only exceptional quality but also a seamless
              customer journey with a creative touch.
            </p>
          </section>

          <section className="space-y-4 about-section">
            <h2 className="text-3xl font-semibold text-gray-800">
              Core Values
            </h2>
            <ul className="pl-6 space-y-2 text-lg text-gray-700 list-disc">
              <li>🌟 Premium quality materials & finish</li>
              <li>🎨 Bold, creative, trend-driven designs</li>
              <li>💬 Customer-first mindset & support</li>
              <li>🚚 Fast, reliable delivery</li>
            </ul>
          </section>

          <section className="space-y-4 md:col-span-2 about-section">
            <h2 className="text-3xl font-semibold text-gray-800">Contact Us</h2>
            <p className="text-lg leading-relaxed text-gray-700">
              📧 Email:{" "}
              <a
                href="mailto:support@ecommerce.vn"
                className="underline text-emerald-600"
              >
                support@ecommerce.vn
              </a>{" "}
              | ☎ Hotline: +84 901 234 567
              <br />
              📍 Visit us at 123 ABC Street, District 1, Ho Chi Minh City
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
