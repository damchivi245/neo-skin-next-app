import { useShippingStore } from "@/store/shippingStore"; // Import Zustand store
import { Radio, RadioGroup, Typography, Card, Stack } from "@mui/material";
import { motion } from "framer-motion"; // Import Framer Motion

type Option = {
  value: string;
  label: string;
  price: number;
};

const shippingOptions: Option[] = [
  { value: "standard", label: "Standard (3–5d)", price: 5 },
  { value: "express", label: "Express (1–2d)", price: 10 },
  { value: "overnight", label: "Overnight", price: 20 },
];

const ShippingMethodSelect = () => {
  const { selectedShippingMethod, setShippingMethod } = useShippingStore(); // Sử dụng Zustand store để lấy và set phương thức vận chuyển

  // Cập nhật giá và phương thức khi người dùng chọn
  const handleShippingMethodChange = (method: string) => {
    const selectedOption = shippingOptions.find((opt) => opt.value === method);
    if (selectedOption) {
      setShippingMethod(method, selectedOption.price); // Lưu phương thức và giá vào store
    }
  };

  return (
    <div>
      <RadioGroup value={selectedShippingMethod}>
        {shippingOptions.map((opt) => (
          <motion.div
            key={opt.value}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <Card
              onClick={() => handleShippingMethodChange(opt.value)}
              elevation={0}
              sx={{
                border: "1px solid",
                borderColor:
                  selectedShippingMethod === opt.value
                    ? "primary.main"
                    : "divider",
                borderRadius: 2,
                px: 2,
                py: 1,
                mb: 1,
                cursor: "pointer",
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1}>
                <Radio checked={selectedShippingMethod === opt.value} />
                <Typography>{opt.label}</Typography>

                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{ ml: 2 }}
                >
                  - ${opt.price}
                </Typography>
              </Stack>
            </Card>
          </motion.div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default ShippingMethodSelect;
