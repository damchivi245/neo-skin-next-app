"use client";
import dynamic from "next/dynamic";

const CheckoutPageComponent = dynamic(
  () => import("@/components/pages/CheckoutPage"),
  {
    ssr: false,
  }
);

export default function CheckoutPage() {
  return <CheckoutPageComponent />;
}
