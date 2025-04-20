/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Divider, Button } from "@mui/material";
import { toast } from "sonner";

import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import PromoBanner from "@/components/Hero/PromoBanner";
import AddressTable from "@/components/table/AddressTable";
import { withAuth } from "@/hoc/withAuth";
import { useAddressStore } from "@/store/addressStore";
import { useUserStore } from "@/store/userStore";
import { Address } from "@/app/types/dataType";

const AddressForm = dynamic(() => import("@/components/form/AddressForm"), {
  ssr: false,
  loading: () => <p>Loading address form...</p>,
});

const AddressPage = () => {
  const { addAddress, updateAddress, removeAddress } = useAddressStore();
  const { user, fetchUserById } = useUserStore();

  const [openAddAddress, setOpenAddAddress] = useState(false);
  const [loading, setLoading] = useState(false);

  const userAddresses = user?.addresses || [];

  useEffect(() => {
    fetchUserById();
  }, [fetchUserById]);

  const handleAddAddress = async (data: Address) => {
    try {
      setLoading(true);
      await addAddress(data);
      await fetchUserById();
      setOpenAddAddress(false);
      const message = useAddressStore.getState().message;
      toast.success(message);
    } catch (error: any) {
      toast.error(error.message || "Thêm địa chỉ thất bại");
    } finally {
      setLoading(false);
    }
  };
  const handleUpdateAddress = async (
    addressId: string,
    updatedData: Address
  ) => {
    try {
      setLoading(true);
      await updateAddress(addressId, updatedData);
      await fetchUserById();
      setOpenAddAddress(false);
      const message = useAddressStore.getState().message;
      toast.success(message);
    } catch (error: any) {
      toast.error(error.message || "Thêm địa chỉ thất bại");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    try {
      setLoading(true);
      await removeAddress(addressId);
      await fetchUserById();
      const message = useAddressStore.getState().message;

      toast.success(message);
    } catch (error: any) {
      toast.error(error.message || "Xóa địa chỉ thất bại");
    } finally {
      setLoading(false);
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
              disabled={loading}
            >
              {openAddAddress ? "Close form" : "Add a new address"}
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
                    loading={loading}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="font-oxygen">
            <h1 className="text-xl uppercase">Your Addresses</h1>
            <AddressTable
              addressesData={userAddresses}
              onEditAddress={handleUpdateAddress}
              onRemoveAddress={handleDeleteAddress}
              loading={loading}
            />
          </div>
        </div>
      </div>

      <Divider />
      <PromoBanner />
    </div>
  );
};

export default withAuth(AddressPage);
