import { TextField, IconButton, Stack } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

type QuantityInputProps = {
  value: number;
  minValue?: number;
  maxValue?: number;
  onChange: (value: number) => void;
};

export default function QuantityInput({
  value,
  minValue = 1,
  maxValue = 99,
  onChange,
}: QuantityInputProps) {
  const handleChange = (newValue: number) => {
    if (newValue < minValue) newValue = minValue;
    if (newValue > maxValue) newValue = maxValue;
    onChange(newValue); // chỉ gọi khi user thực sự thao tác
  };

  return (
    <Stack direction="row" spacing={1} alignItems="center">
      <IconButton size="small" onClick={() => handleChange(value - 1)}>
        <RemoveIcon />
      </IconButton>
      <TextField
        type="number"
        value={value}
        size="small"
        inputProps={{
          min: minValue,
          max: maxValue,
          style: { textAlign: "center" },
        }}
        onChange={(e) => handleChange(Number(e.target.value))}
        sx={{
          width: 40,
          "& input": {
            textAlign: "center",
            padding: "6px",
            fontSize: "14px",
          },
          "& input[type=number]": {
            MozAppearance: "textfield",
          },
          "& input[type=number]::-webkit-outer-spin-button, & input[type=number]::-webkit-inner-spin-button":
            {
              WebkitAppearance: "none",
              margin: 0,
            },
        }}
      />
      <IconButton size="small" onClick={() => handleChange(value + 1)}>
        <AddIcon />
      </IconButton>
    </Stack>
  );
}
