import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import React from "react";

const AddressPage = () => {
  return (
    <div className="min-h-screen px-4 py-4 space-y-6 container mx-auto">
      <CustomBreadcrumbs />
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-center">My Addresses</h1>
      </div>
    </div>
  );
};

export default AddressPage;
