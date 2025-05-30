/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Divider, Button, Skeleton } from "@mui/material";
import { toast } from "sonner";

import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import PromoBanner from "@/components/Hero/PromoBanner";
import AddressTable from "@/components/table/AddressTable";
import { withAuth } from "@/hoc/withAuth";
import { Address } from "@/app/types/dataType";
import {
  useAddAddressMutation,
  useRemoveAddressMutation,
  useUpdateAddressMutation,
  useUserAddressesQuery,
} from "@/hooks/useAddressQuery";
import { useSessionUser } from "@/context/sessionContext";

const AddressForm = dynamic(() => import("@/components/form/AddressForm"), {
  ssr: false,
  loading: () => <p>Loading address form...</p>,
});

const AddressComponent = () => {
  const { data: session } = useSessionUser();
  const userId = session?.user.id || "";
  const { data: addresses = [], isLoading } = useUserAddressesQuery(userId);
  const addAddressMutation = useAddAddressMutation(userId);
  const updateAddressMutation = useUpdateAddressMutation(userId);
  const removeAddressMutation = useRemoveAddressMutation(userId);

  const [openAddAddress, setOpenAddAddress] = useState(false);

  const handleAddAddress = async (data: Address) => {
    try {
      const res = await addAddressMutation.mutateAsync(data);
      toast.success(res.message);
      setOpenAddAddress(false);
    } catch (error: any) {
      toast.error(error?.message || "Thêm địa chỉ thất bại");
    }
  };

  const handleUpdateAddress = async (
    addressId: string,
    updatedData: Address
  ) => {
    try {
      const res = await updateAddressMutation.mutateAsync({
        addressId,
        updatedData,
      });
      toast.success(res.message);
    } catch (error: any) {
      toast.error(error?.message || "Cập nhật địa chỉ thất bại");
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    try {
      const res = await removeAddressMutation.mutateAsync(addressId);
      toast.success(res.message);
    } catch (error: any) {
      toast.error(error?.message || "Xóa địa chỉ thất bại");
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
              disabled={isLoading}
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
                    loading={addAddressMutation.isPending}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="space-y-2 font-oxygen">
            <h1 className="text-xl uppercase">Your Addresses</h1>

            {isLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton
                    key={i}
                    variant="rectangular"
                    height={80}
                    className="rounded-lg"
                    animation="wave"
                  />
                ))}
              </div>
            ) : (
              <AddressTable
                addressesData={Array.isArray(addresses) ? addresses : []}
                onEditAddress={handleUpdateAddress}
                onRemoveAddress={handleDeleteAddress}
                loading={isLoading}
              />
            )}
          </div>
        </div>
      </div>

      <Divider />
      <PromoBanner />
    </div>
  );
};

export default withAuth(AddressComponent);
