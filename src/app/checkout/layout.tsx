import type { Metadata } from "next";
import "../globals.css";
import CheckoutClientLayout from "@/components/Layout/CheckoutLayout";
import CheckoutNavbar from "@/components/Header/Navbar/CheckoutNavbar";

export const metadata: Metadata = {
  title: "Neoskin - Checkout",
  description: "Making a difference in the world of design",
};

export default function CheckoutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <CheckoutClientLayout>
      <div className="px-4 py-8 space-y-2 md:px-10 size-full ">
        <CheckoutNavbar />
        {children}
      </div>
    </CheckoutClientLayout>
  );
}
