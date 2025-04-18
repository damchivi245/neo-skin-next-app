import { useEffect, useState } from "react";
import { TextField, IconButton, Stack } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

type QuantityInputProps = {
  initialValue?: number;
  minValue?: number;
  maxValue?: number;
  onChange?: (value: number) => void;
};

export default function QuantityInput({
  initialValue,
  minValue = 1,
  maxValue = 99,
  onChange,
}: QuantityInputProps) {
  const [value, setValue] = useState(minValue || initialValue || 1);
  useEffect(() => {
    onChange?.(value);
  }, [value, onChange]);

  const handleChange = (newValue: number) => {
    if (newValue < minValue) newValue = minValue;
    if (newValue > maxValue) newValue = maxValue;
    setValue(newValue);
  };

  return (
    <Stack direction="row" spacing={1} alignItems="center">
      <IconButton size="small" onClick={() => handleChange(value - 1)}>
        <RemoveIcon />
      </IconButton>
      <TextField
        type="number"
        value={value || initialValue}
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
          "& input[type=number]::-webkit-outer-spin-button": {
            WebkitAppearance: "none",
            margin: 0,
          },
          "& input[type=number]::-webkit-inner-spin-button": {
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
