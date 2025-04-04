import { useState } from "react";
import { TextField, IconButton, Stack } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

export default function QuantityInput() {
  const [value, setValue] = useState(1);

  const handleChange = (newValue: number) => {
    if (newValue >= 1) setValue(newValue);
  };

  return (
    <Stack direction="row" spacing={1} alignItems="center">
      <IconButton onClick={() => handleChange(value - 1)}>
        <RemoveIcon />
      </IconButton>
      <TextField
        type="number"
        value={value}
        size="small"
        inputProps={{ min: 1, style: { textAlign: "center", width: 60 } }}
        onChange={(e) => handleChange(Number(e.target.value))}
        sx={{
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
      <IconButton onClick={() => handleChange(value + 1)}>
        <AddIcon />
      </IconButton>
    </Stack>
  );
}
