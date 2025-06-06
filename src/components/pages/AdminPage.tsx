"use client";
import React from "react";
import RevenueMap from "../Chart/RevenueMap";

const AdminPage = () => {
  return (
    <div className="p-2 bg-white border rounded-lg border-emerald-500 size-full">
      <RevenueMap />
    </div>
  );
};

export default AdminPage;
