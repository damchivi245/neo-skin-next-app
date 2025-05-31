"use client";

import { Box, Typography, Card, CardActionArea, Button } from "@mui/material";
import { motion } from "framer-motion";
import Image from "next/image";
import { getAuthAxios } from "@/lib/axiosAuth";
import { useUserCartQuery } from "@/hooks/useUserCartQuery";
import { CartItem } from "@/app/types/dataType";
import { useShippingStore } from "@/store/shippingStore";
import { toast } from "sonner";
import { useLocalAddressStore } from "@/store/addressStore";
import { useSessionUser } from "@/context/sessionContext";

const methods = [
  { id: "credit", label: "Credit Card", icon: "/images/credit-card.png" },
  { id: "paypal", label: "PayPal", icon: "/images/PayPal.png" },
];

type Props = {
  value: string;
  onChange: (val: string) => void;
};

export default function PaymentMethodSelect({ value, onChange }: Props) {
  const { data: session } = useSessionUser();
  const { data: userCart } = useUserCartQuery(session?.user.id || "");
  const { shippingPrice, selectedShippingMethod } = useShippingStore(); // Sử dụng Zustand store để lấy và set phương thức vận chuyển
  const { LocalAddresses } = useLocalAddressStore();

  const firstAddress = LocalAddresses[0]
    ? `${LocalAddresses[0].street}, ${LocalAddresses[0].city}, ${LocalAddresses[0].state}, ${LocalAddresses[0].country}`
    : "No address";

  const handlePayment = async () => {
    if (!firstAddress) {
      toast.error("Shipping address not found");
      return;
    }
    try {
      if (!userCart) {
        toast.error("Cart is empty");
        return;
      }
      const axios = await getAuthAxios();

      let endpoint = "/checkout/stripe";
      if (value === "paypal") endpoint = "/checkout/PayPal";
      const items = userCart?.items.map((item: CartItem) => ({
        name:
          item.customization.productTitle ||
          item.variant?.product?.productTitle ||
          "No-product-name",
        amount:
          (item.totalPrice || item.variant?.discountedPrice) ??
          item.variant?.price ??
          0,
        quantity: item.quantity,
      }));

      const response = await axios.post(endpoint, {
        currency: "usd",
        items,
        shipping: shippingPrice,
        shippingType: selectedShippingMethod,
        shippingInfo: firstAddress,
        addressId: LocalAddresses[0].id,
      });

      if (response.data?.url) {
        // Chuyển hướng người dùng đến trang thanh toán của bên thứ ba
        window.location.href = response.data.url;
      } else {
        console.error("Không nhận được URL để chuyển hướng");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <Box display="flex" flexDirection="column" gap={2}>
      {methods.map(({ id, label, icon }) => {
        const selected = value === id;

        return (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <Card
              variant="outlined"
              sx={{
                borderColor: selected ? "primary.main" : "grey.300",
                boxShadow: selected ? 3 : 0,
                borderRadius: 2,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              <CardActionArea
                onClick={() => onChange(id)}
                sx={{
                  p: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  gap: 1,
                }}
              >
                <Image src={icon} alt={label} width={24} height={24} />
                <Typography fontWeight={700}>{label}</Typography>
              </CardActionArea>
            </Card>
          </motion.div>
        );
      })}

      {/* Nút thanh toán */}
      <Button
        variant="contained"
        onClick={handlePayment}
        disabled={!value || LocalAddresses.length === 0}
      >
        {value === "credit"
          ? "Pay with Credit Card"
          : `Pay with ${value === "paypal" ? "PayPal" : "ZaloPay"}`}
      </Button>
      {LocalAddresses.length === 0 && (
        <Typography color="error" fontSize={14}>
          * Please adding address before checkout to continue.
        </Typography>
      )}
    </Box>
  );
}
