"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Address } from "@/app/types/dataType";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";
import { toast } from "sonner";
import AlertDialog from "../Popup/custom-dialog";
import UpdateAddressForm from "../form/UpdateAddressForm";
import { useState } from "react";

interface AddressProps {
  addressesData: Address[];
  onRemoveAddress?: (addressId: string) => void;
  onEditAddress: (addressId: string, updatedAddress: Address) => void;
  loading?: boolean;
}

export default function AddressList({
  addressesData,
  onRemoveAddress,
  onEditAddress,
  loading,
}: AddressProps) {
  const [open, setOpen] = useState(false);
  const handleDialogOpen = () => {
    setOpen(true);
  };

  const handleDialogClose = () => {
    setOpen(false);
  };

  const handleEditAddress = async (
    addressId: string,
    updatedAddress: Address
  ) => {
    try {
      await onEditAddress(addressId, updatedAddress);
      handleDialogClose();
    } catch (error: any) {
      toast.error(error);
    }
  };

  return (
    <div className="min-h-[100vh] space-y-4">
      {addressesData?.length ? (
        addressesData.map((address, index) => (
          <div key={address.id} className="space-y-2 text-sm">
            <TableContainer component={Paper}>
              <Typography variant="h6" sx={{ p: 2 }}>
                Shipping Information #{index + 1}
              </Typography>
              <Table size="small">
                <TableBody
                  sx={{
                    "& td": {
                      fontSize: "0.875rem",
                      paddingY: 0.5,
                    },
                  }}
                >
                  <TableRow>
                    <TableCell>Full Name</TableCell>
                    <TableCell>{address.fullName}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Phone</TableCell>
                    <TableCell>{address.phone}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Postal/Zip Code</TableCell>
                    <TableCell>{address.postalCode}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Address</TableCell>
                    <TableCell>{address.street}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>State</TableCell>
                    <TableCell>{address.state}</TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell>City</TableCell>
                    <TableCell>{address.city}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Country</TableCell>
                    <TableCell>{address.country}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>

            <div className="flex items-center justify-end gap-3">
              <AlertDialog isOpen={open}>
                <UpdateAddressForm
                  addressData={address}
                  onCancel={() => setOpen(false)}
                  onSubmitForm={(updatedAddress) =>
                    address.id && handleEditAddress(address.id, updatedAddress)
                  }
                />
              </AlertDialog>

              <button
                onClick={() => address.id && onRemoveAddress?.(address.id)}
                className="text-sm text-white rounded-md bg-black px-4 py-2 cursor-pointer transition duration-300 ease-in-out transform hover:bg-gray-800 active:scale-95"
                disabled={loading}
              >
                Delete
              </button>
              <button
                className="bg-emerald-500 text-white cursor-pointer px-4 py-2 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed transition duration-300 ease-in-out transform hover:bg-emerald-600 active:scale-95"
                onClick={handleDialogOpen}
                disabled={loading}
              >
                Edit
              </button>
            </div>
          </div>
        ))
      ) : (
        <p>Address list is empty</p>
      )}
    </div>
  );
}
