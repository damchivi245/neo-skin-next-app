/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";

import AddressForm from "../form/AddressForm";
import AddressTable from "@/components/table/AddressTable";
import { useUserAddressesQuery } from "@/hooks/useAddressQuery";
import { useLocalAddressStore } from "@/store/addressStore";
import { Address } from "@/app/types/dataType";
import ContactInput from "../form/ContactInput";

const Checkout = () => {
  const { data: session } = useSession();
  const isGuest = !session?.user.id;

  const STORAGE_KEY = "checkout-contact";

  // Lấy contact từ sessionStorage hoặc từ session nếu có thông tin người dùng
  const [contact, setContact] = useState(() => {
    if (typeof window !== "undefined") {
      // Kiểm tra xem sessionStorage có giá trị không, nếu không thì lấy từ session
      const savedContact = sessionStorage.getItem(STORAGE_KEY);
      if (savedContact) return savedContact;
      if (session?.user?.email) return session.user.email;
    }
    return "";
  });
  const currentContact = session?.user?.email || contact || "";
  // Cập nhật giá trị contact khi thay đổi trong input
  const handleDebounceChange = (value: string) => {
    setContact(value);
    if (typeof window !== "undefined") {
      sessionStorage.setItem(STORAGE_KEY, value);
    }
  };

  const [openAddAddress, setOpenAddAddress] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState("");

  const { LocalAddresses, addAddress, updateAddress, removeAddress } =
    useLocalAddressStore();

  const { data: addresses = [] as Address[], isLoading } =
    useUserAddressesQuery(session?.user.id || "");

  const handleSelectChange = (e: SelectChangeEvent<string>) => {
    const selectedId = e.target.value;
    setSelectedAddressId(selectedId);

    // Lưu địa chỉ vào localStorage khi có lựa chọn
    if (selectedId) {
      const selectedAddress = Array.isArray(addresses)
        ? addresses.find((addr) => addr.id === selectedId)
        : undefined;
      if (selectedAddress) {
        addAddress(selectedAddress);
      }
    }
  };

  const handleAddAddress = async (data: Address) => {
    try {
      const addressWithId = {
        ...data,
        id: isGuest ? crypto.randomUUID() : data.id,
      };

      addAddress(addressWithId);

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
      updateAddress(addressId, updatedData);
    } catch (error: any) {
      toast.error(error?.message || "Cập nhật địa chỉ thất bại");
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    try {
      removeAddress(addressId);
    } catch (error: any) {
      toast.error(error?.message || "Xóa địa chỉ thất bại");
    }
  };
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedAddress = localStorage.getItem("selectedAddress");
      if (savedAddress) {
        const parsedAddress = JSON.parse(savedAddress);
        setSelectedAddressId(parsedAddress.id);
      }
    }
  }, []);
  return (
    <div className="flex flex-col gap-3 h-full">
      {/* ContactInput component cho phép nhập thông tin liên lạc */}
      <ContactInput
        value={currentContact}
        onDebounceChange={handleDebounceChange}
      />

      <h4 className="text-xl font-bold">Shipping Address</h4>

      <AnimatePresence mode="wait">
        {!isGuest ? (
          <motion.div
            key="user"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3 }}
          >
            <FormControl fullWidth size="small">
              <InputLabel id="address-select-label">Select Address</InputLabel>
              <Select
                labelId="address-select-label"
                value={selectedAddressId}
                label="Select Address"
                onChange={handleSelectChange}
              >
                {Array.isArray(addresses) &&
                  addresses.map((addr) => (
                    <MenuItem key={addr.id} value={addr.id}>
                      {`${addr.fullName}, ${addr.street}, ${addr.city}, ${addr.state}, ${addr.country}`}
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
          </motion.div>
        ) : (
          <motion.div
            key="guest"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <Box display="flex" flexDirection="column" gap={2}>
              <Button
                onClick={() => setOpenAddAddress((prev) => !prev)}
                color="secondary"
                variant="outlined"
                disabled={isLoading}
              >
                {openAddAddress ? "Close form" : "Add a new address"}
              </Button>

              <AnimatePresence>
                {openAddAddress && (
                  <motion.div
                    key="address-form"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <AddressForm
                      onCancel={() => setOpenAddAddress(false)}
                      onSubmitForm={handleAddAddress}
                      loading={isLoading}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <AddressTable
                addressesData={LocalAddresses || []}
                onEditAddress={handleUpdateAddress}
                onRemoveAddress={handleDeleteAddress}
                loading={isLoading}
              />
            </Box>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Checkout;
