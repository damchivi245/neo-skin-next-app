import ClientLayout from "@/components/Layout/ClientLayout";
import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/authOptions";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Neoskin - Creative Design",
  description: "Making a difference in the world of design",
};

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role === "admin") {
    redirect("/overview");
  }
  return <ClientLayout>{children}</ClientLayout>;
}
