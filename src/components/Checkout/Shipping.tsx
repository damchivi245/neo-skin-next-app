"use client";

import ShippingMethodSelect from "@/components/Checkout/ShippingMethodSelect";
import { useLocalAddressStore } from "@/store/addressStore";
import { Box, Card, CardContent, Divider, Typography } from "@mui/material";
import { useSession } from "next-auth/react";
import React, { useState } from "react";

const Shipping = () => {
  const { LocalAddresses } = useLocalAddressStore();

  const STORAGE_KEY = "checkout-contact";
  const { data: session } = useSession();

  // Lấy contact từ sessionStorage khi component render lần đầu
  const [contact] = useState(() => {
    if (typeof window !== "undefined") {
      // Kiểm tra xem sessionStorage có giá trị không, nếu không thì lấy từ session
      const savedContact = sessionStorage.getItem(STORAGE_KEY);
      if (savedContact) return savedContact;
      if (session?.user?.email) return session.user.email;
    }
    return "";
  });

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Card className="w-full border border-emerald-500">
        <CardContent className="flex flex-col gap-2 ">
          <div className="flex flex-col ">
            <h4 className="text-lg font-semibold">Contact</h4>
            <p>{contact}</p>
          </div>
          <Divider />

          {Array.isArray(LocalAddresses) &&
            LocalAddresses.map((addr) => (
              <div key={addr.id} className="flex flex-col gap-2" id={addr.id}>
                <h4 className="text-lg font-semibold">Ship to</h4>
                {`${addr.street}, ${addr.city}, ${addr.state}, ${addr.country}`}
              </div>
            ))}
        </CardContent>
      </Card>

      <Card className="w-full border  border-emerald-500">
        <CardContent className="flex flex-col ">
          <Typography variant="h6" fontWeight={600}>
            Shipping Method
          </Typography>
          <Divider />
          <ShippingMethodSelect />
        </CardContent>
      </Card>
    </Box>
  );
};

export default Shipping;
