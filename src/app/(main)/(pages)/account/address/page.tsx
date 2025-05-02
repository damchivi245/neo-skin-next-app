"use client";

import dynamic from "next/dynamic";

const AddressPageComponent = dynamic(
  () => import("@/components/pages/AddressPage"),
  {
    ssr: false,
  }
);

export default function AddressPage() {
  return <AddressPageComponent />;
}
