import { Controller, Control } from "react-hook-form";
import { TextField, Checkbox, FormControlLabel, Button } from "@mui/material";
import { ProductFormValues } from "@/hooks/useAddProductForm";

export const VariantItem = ({
  control,
  index,
  onRemove,
}: {
  control: Control<ProductFormValues>;
  index: number;
  onRemove: () => void;
}) => (
  <div className="relative p-2 space-y-2 border rounded-lg border-emerald-500">
    <div className="grid grid-cols-2 gap-2">
      <Controller
        name={`variants.${index}.VariantTitle`}
        control={control}
        render={({ field }) => <TextField {...field} label="Title" fullWidth />}
      />
      <Controller
        name={`variants.${index}.sku`}
        control={control}
        render={({ field }) => <TextField {...field} label="SKU" fullWidth />}
      />
      <Controller
        name={`variants.${index}.price`}
        control={control}
        render={({ field }) => (
          <TextField {...field} label="Price" type="number" fullWidth />
        )}
      />
      <Controller
        name={`variants.${index}.discountedPrice`}
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Discounted Price"
            type="number"
            fullWidth
          />
        )}
      />
      <Controller
        name={`variants.${index}.grams`}
        control={control}
        render={({ field }) => (
          <TextField {...field} label="Grams" type="number" fullWidth />
        )}
      />
      <Controller
        name={`variants.${index}.imageUrl`}
        control={control}
        render={({ field }) => (
          <TextField {...field} label="Image URL" fullWidth />
        )}
      />
    </div>

    <div className="flex gap-4">
      <Controller
        name={`variants.${index}.isCustom`}
        control={control}
        render={({ field }) => (
          <FormControlLabel
            control={
              <Checkbox checked={field.value} onChange={field.onChange} />
            }
            label="Custom"
          />
        )}
      />
      <Controller
        name={`variants.${index}.requiresShipping`}
        control={control}
        render={({ field }) => (
          <FormControlLabel
            control={
              <Checkbox checked={field.value} onChange={field.onChange} />
            }
            label="Requires Shipping"
          />
        )}
      />
      <Controller
        name={`variants.${index}.taxable`}
        control={control}
        render={({ field }) => (
          <FormControlLabel
            control={
              <Checkbox checked={field.value} onChange={field.onChange} />
            }
            label="Taxable"
          />
        )}
      />
    </div>

    <Button onClick={onRemove} color="error" variant="contained">
      Remove
    </Button>
  </div>
);
