"use client";

import { Box, Typography, Card, CardActionArea, Button } from "@mui/material";
import { motion } from "framer-motion";
import Image from "next/image";
import { getAuthAxios } from "@/lib/axiosAuth";

const methods = [
  { id: "credit", label: "Credit Card", icon: "/images/credit-card.png" },
  { id: "paypal", label: "PayPal", icon: "/images/PayPal.png" },
  { id: "zalo", label: "ZaloPay", icon: "/images/ZaloPay.png" },
];

type Props = {
  value: string;
  onChange: (val: string) => void;
};

export default function PaymentMethodSelect({ value, onChange }: Props) {
  const handlePayment = async () => {
    try {
      const axios = await getAuthAxios();

      let endpoint = "/checkout";
      if (value === "paypal") endpoint = "/api/payment/paypal";
      if (value === "zalo") endpoint = "/api/payment/zalo";

      const response = await axios.post(endpoint, {
        currency: "usd",
        items: [{ name: "Sản phẩm A", amount: 5000, quantity: 2 }],
      });

      window.location.href = response.data.url;
    } catch (error) {
      console.error("Lỗi khi thanh toán:", error);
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
      <Button variant="contained" disabled={!value} onClick={handlePayment}>
        Pay with {value === "credit" ? "Credit Card" : value}
      </Button>
    </Box>
  );
}
