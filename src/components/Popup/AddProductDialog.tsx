import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { Label } from "@/components/ui/label";
import AlertDialog from "./custom-dialog";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextareaAutosize } from "@mui/base/TextareaAutosize";
import {
  getEmptyProduct,
  getEmptyVariant,
  ProductFormValues,
  productSchema,
} from "@/hooks/useAddProductForm";
import { useCreateProduct } from "@/hooks/useProductsQuery";
import { VariantItem } from "../form/VariantItem";

export default function AddProductDialog({
  isOpen,
  onOpenChange,
  allBrands,
  allTypes,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  allBrands: { id: string; BrandsTitle: string }[];
  allTypes: { id: string; ProductTypeTitle: string }[];
}) {
  const createProduct = useCreateProduct();

  const { control, handleSubmit, reset } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: getEmptyProduct(),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "variants",
  });

  const onSubmit = (data: ProductFormValues) => {
    const newProduct = {
      ...data,
      id: Date.now().toString(),
      productId: crypto.randomUUID(),
      brandId: data.brand.id,
      productTypeId: data.productType.id,
      imageUrl: data.imageUrl?.trim() ? data.imageUrl : "/images/no-image.png",
      brand: {
        ...data.brand,
        id: data.brand.id,
        imageUrl: data.imageUrl?.trim()
          ? data.imageUrl
          : "/images/no-image.png",

        description: data.brand.description ?? "",
      },
      productType: {
        ...data.productType,

        imageUrl: data.imageUrl?.trim()
          ? data.imageUrl
          : "/images/no-image.png",

        description: data.productType.description ?? "",
      },
      variants: data.variants.map((variant, idx) => ({
        ...variant,
        id: variant.id || `${Date.now()}-${idx}`,
        variantId: variant.variantId || `${Date.now()}-${idx}-variant`,
        VariantTitle: variant.VariantTitle || "",
        sku: variant.sku || "",
        imageUrl: variant.imageUrl?.trim()
          ? variant.imageUrl
          : "/images/no-image.png",

        grams: Number(variant.grams) || 0,
        price: Number(variant.price) || 0,
        discountedPrice: Number(variant.discountedPrice) || 0,
      })),
    };
    createProduct.mutate(newProduct);
    reset();
    onOpenChange(false);
  };

  return (
    <AlertDialog isOpen={isOpen} onClose={() => onOpenChange(false)}>
      <Label className="text-xl">Add New Product</Label>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mx-4 sm:mx-0 size-full font-oxygen"
      >
        <div className="grid gap-4 py-4">
          <Controller
            name="productTitle"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Product Name"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                fullWidth
              />
            )}
          />

          <div className="grid grid-cols-2 gap-4">
            <FormControl fullWidth>
              <InputLabel id="brand-label">Brand</InputLabel>
              <Controller
                name="brand.id"
                control={control}
                render={({ field }) => (
                  <Select {...field} label="Brand" labelId="brand-label">
                    {allBrands.map((brand) => (
                      <MenuItem key={brand.id} value={brand.id}>
                        {brand.BrandsTitle}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
              {/* <Controller
                name="brand.BrandsTitle"
                control={control}
                render={({ field }) => (
                  <Select {...field} label="Brand" labelId="brand-label">
                    {allBrands.map((brand) => (
                      <MenuItem key={brand} value={brand}>
                        {brand}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              /> */}
            </FormControl>

            <FormControl fullWidth>
              <InputLabel id="type-label">Type</InputLabel>
              <Controller
                name="productType.id"
                control={control}
                render={({ field }) => (
                  <Select {...field} label="Type" labelId="type-label">
                    {allTypes.map((type) => (
                      <MenuItem key={type.id} value={type.id}>
                        {type.ProductTypeTitle}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
            </FormControl>
          </div>

          <div className="space-y-2">
            <Label className="text-lg font-bold">Variants</Label>
            <div className="flex flex-col gap-4">
              {fields.map((field, index) => (
                <VariantItem
                  key={field.id}
                  control={control}
                  index={index}
                  onRemove={() => remove(index)}
                />
              ))}
              <Button
                variant="outlined"
                onClick={() => append(getEmptyVariant())}
              >
                + Add Variant
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-lg font-bold">Description</Label>
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <TextareaAutosize
                  {...field}
                  placeholder="Enter product description"
                  className="min-h-[100px] w-full p-2"
                />
              )}
            />
          </div>
        </div>

        <Button type="submit" variant="contained">
          Add Product
        </Button>
      </form>
    </AlertDialog>
  );
}
