/* eslint-disable @typescript-eslint/no-explicit-any */
import { Address } from "@/app/types/dataType";
import { useAddressStore } from "@/store/addressStore";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Typography,
  Button,
} from "@mui/material";
import { toast } from "sonner";
import AlertDialog from "../Popup/custom-dialog";
import UpdateAddressForm from "../form/UpdateAddressForm";
import { useState } from "react";

interface AddressProps {
  addressesData: Address[];
}

export default function AddressList({ addressesData }: AddressProps) {
  const { updateAddress, removeAddress } = useAddressStore();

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
      await updateAddress(addressId, updatedAddress);
      const message = useAddressStore.getState().message;
      if (!message) {
        return;
      }
      toast.success(message);
      handleDialogClose();
    } catch (error: any) {
      toast.error(error);
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    try {
      await removeAddress(addressId);
      const message = useAddressStore.getState().message;
      if (!message) {
        return;
      }
      toast.success(message);
    } catch (error: any) {
      toast.error(error);
    }
  };
  return (
    <div className="space-y-4">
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

            <div className="flex items-center justify-between gap-3">
              <AlertDialog isOpen={open}>
                <UpdateAddressForm
                  addressData={address}
                  onCancel={() => setOpen(false)}
                  onSubmitForm={(updatedAddress) =>
                    address.id && handleEditAddress(address.id, updatedAddress)
                  }
                />
              </AlertDialog>

              <Button
                variant="contained"
                color="primary"
                onClick={handleDialogOpen}
              >
                Edit Address
              </Button>

              <Button
                onClick={() => address.id && handleDeleteAddress(address.id)}
                variant="contained"
                color="error"
              >
                Delete
              </Button>
            </div>
          </div>
        ))
      ) : (
        <p>Address list is empty</p>
      )}
    </div>
  );
}
