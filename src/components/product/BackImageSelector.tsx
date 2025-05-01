import { BackImage } from "@/constant/data";
import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import Image from "next/image";

const BackImageSelector = ({
  selectedBack,
  setSelectedBack,
  backImages,
  formatCurrency,
}: {
  selectedBack: string;
  setSelectedBack: (value: string) => void;
  backImages: BackImage[];
  formatCurrency: (value: number) => string;
}) => {
  return (
    <FormControl fullWidth>
      <InputLabel id="back-select-label">Style</InputLabel>
      <Select
        labelId="back-select-label"
        value={selectedBack}
        label="Chọn layout"
        onChange={(e) => setSelectedBack(e.target.value)}
      >
        {backImages.map((img) => (
          <MenuItem key={img.id} value={img.imageUrl}>
            <Box display="flex" alignItems="center" gap={2}>
              <Image
                width={80}
                height={80}
                src={img.imageUrl}
                alt={img.name}
                className="object-cover rounded size-18"
              />
              <Box>
                <Typography>{img.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {formatCurrency(img.price)}
                </Typography>
              </Box>
            </Box>
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default BackImageSelector;
