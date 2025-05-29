import AdminClientLayout from "@/components/Layout/AdminLayout";
import type { Metadata } from "next";
// import { getServerSession } from "next-auth";
// import { redirect } from "next/navigation";
// import { authOptions } from "../lib/authOptions";

export const metadata: Metadata = {
  title: "Neoskin - Creative Design",
  description: "Making a difference in the world of design",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const session = await getServerSession(authOptions);

  // if (!session || session.user.role !== "admin") {
  //   redirect("/");
  // }

  return <AdminClientLayout>{children}</AdminClientLayout>;
}
