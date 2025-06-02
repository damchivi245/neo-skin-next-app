import ClientLayout from "@/components/Layout/ClientLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Neoskin - Creative Design",
  description: "Making a difference in the world of design",
};

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ClientLayout>{children}</ClientLayout>;
}
