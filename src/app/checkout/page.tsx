"use client";

import dynamic from "next/dynamic";

const CheckoutPageComponent = dynamic(
  () => import("@/components/pages/CheckoutPage"),
  {
    ssr: false,
  }
);

export default function AddressPage() {
  return <CheckoutPageComponent />;
}
