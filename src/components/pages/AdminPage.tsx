"use client";
import { useSessionUser } from "@/context/sessionContext";
import React from "react";

const AdminPage = () => {
  const { data } = useSessionUser();
  console.log("Session Test:", data);
  return <div>AdminPage</div>;
};

export default AdminPage;
