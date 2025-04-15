/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import { Button, Divider } from "@mui/material";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AddressTable from "@/components/table/AddressTable";
import { useAddressStore } from "@/store/addressStore";
import PromoBanner from "@/components/Hero/PromoBanner";
import { withAuth } from "@/hoc/withAuth";
import dynamic from "next/dynamic";
import { Address } from "@/app/types/dataType";
import { toast } from "sonner";

const AddressForm = dynamic(() => import("@/components/form/AddressForm"), {
  ssr: false,
  loading: () => <p>Loading address form...</p>,
});

const AddressPage = () => {
  const { userAddresses, fetchUserAddresses, addAddress } = useAddressStore();
  const [openAddAddress, setOpenAddAddress] = useState(false);

  useEffect(() => {
    fetchUserAddresses();
  }, [fetchUserAddresses]);

  const handleAddAddress = async (data: Address) => {
    try {
      await addAddress(data);
      const message = useAddressStore.getState().message;
      if (!message) {
        return;
      }
      toast.success(message);
      setOpenAddAddress(false);
    } catch (error: any) {
      toast.error(error);
    }
  };

  return (
    <div className="space-y-3 size-full">
      <div className="container h-full p-4 mx-auto space-y-4">
        <CustomBreadcrumbs />
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-center">My Addresses</h1>
          <div className="flex items-center justify-between gap-4 font-oxygen">
            <Button
              onClick={() => setOpenAddAddress((prev) => !prev)}
              color="secondary"
              variant="outlined"
            >
              Add a new address
            </Button>
            <Link className="text-xs hover:underline" href="/account">
              Return to account details
            </Link>
          </div>

          <motion.div
            layout="position"
            className="overflow-hidden transition-all duration-300 font-oxygen"
          >
            <AnimatePresence>
              {openAddAddress && (
                <motion.div
                  key="add-form"
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 100 }}
                  transition={{ duration: 0.3 }}
                  className="w-full p-3 bg-white"
                >
                  <AddressForm
                    onCancel={() => setOpenAddAddress(false)}
                    onSubmitForm={handleAddAddress}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="font-oxygen">
            <h1 className="text-xl uppercase">Your Address</h1>
            <AddressTable addressesData={userAddresses} />
          </div>
        </div>
      </div>
      <Divider />
      <PromoBanner />
    </div>
  );
};

export default withAuth(AddressPage);
