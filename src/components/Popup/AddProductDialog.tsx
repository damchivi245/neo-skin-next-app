/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  TextareaAutosize,
} from "@mui/material";
import { Label } from "@/components/ui/label";
import { Product } from "@/app/types/dataType";
import AlertDialog from "./custom-dialog";

export default function AddProductDialog({
  isOpen,
  onOpenChange,
  newProduct,
  setNewProduct,
  allBrands,
  allTypes,
  products,
  handleAddProduct,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  newProduct: Product;
  setNewProduct: (data: Product) => void;
  allBrands: string[];
  allTypes: string[];
  products: Product[];
  handleAddProduct: () => void;
}) {
  const updateVariant = (key: string, value: any) => {
    const variant = newProduct.variants[0] || {};
    setNewProduct({
      ...newProduct,
      variants: [{ ...variant, [key]: value }],
    });
  };
  console.log("render AddProductDialog");
  return (
    <AlertDialog isOpen={isOpen} onClose={() => onOpenChange(false)}>
      <div className="mx-4 sm:mx-0 size-full">
        <div>
          <h3>Add New Product</h3>
          <p>Create a new product in your inventory.</p>
        </div>

        <div className="grid gap-4 py-4">
          <div className="flex gap-2 items-center justify-between">
            <TextField
              fullWidth
              label="Product Name"
              value={newProduct.productTitle}
              onChange={(e) =>
                setNewProduct({ ...newProduct, productTitle: e.target.value })
              }
              placeholder="Enter product name"
            />
            <TextField
              fullWidth
              label="SKU"
              value={newProduct.variants[0]?.sku || ""}
              onChange={(e) => updateVariant("sku", e.target.value)}
              placeholder="Enter SKU"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormControl fullWidth>
              <InputLabel id="brand-label">Brand</InputLabel>
              <Select
                labelId="brand-label"
                value={newProduct.brand.id}
                label="Brand"
                onChange={(e) => {
                  const selectedBrand = products
                    .map((p) => p.brand)
                    .find((b) => b.id === e.target.value);
                  if (selectedBrand) {
                    setNewProduct({ ...newProduct, brand: selectedBrand });
                  }
                }}
              >
                {allBrands.map((brand) => (
                  <MenuItem key={brand} value={brand}>
                    {brand}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel id="type-label">Type</InputLabel>
              <Select
                labelId="type-label"
                value={newProduct.productType.ProductTypeTitle}
                label="Type"
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    productType: {
                      ...newProduct.productType,
                      ProductTypeTitle: e.target.value,
                    },
                  })
                }
              >
                {allTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Price"
              type="number"
              value={newProduct.variants[0]?.price || ""}
              onChange={(e) =>
                updateVariant("price", parseFloat(e.target.value))
              }
              placeholder="0.00"
            />
            <TextField
              label="Discount Price"
              type="number"
              value={newProduct.variants[0]?.discountedPrice || ""}
              onChange={(e) =>
                updateVariant("discountPrice", parseFloat(e.target.value))
              }
              placeholder="0.00"
            />
            {/* <TextField
              label="Stock"
              type="number"
              value={newProduct.stock || ""}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  stock: parseInt(e.target.value, 10),
                })
              }
              placeholder="0"
            /> */}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <TextareaAutosize
              id="description"
              value={newProduct.description}
              onChange={(e) =>
                setNewProduct({ ...newProduct, description: e.target.value })
              }
              placeholder="Enter product description"
              className="min-h-[100px] p-2"
            />
          </div>
        </div>

        <Button
          type="submit"
          variant="contained"
          onClick={handleAddProduct}
          className="w-full sm:w-auto"
        >
          Add Product
        </Button>
      </div>
    </AlertDialog>
  );
}
