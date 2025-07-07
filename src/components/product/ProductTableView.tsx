"use client";

import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Eye, Edit, Trash2, MoreHorizontal } from "lucide-react";
import { Button } from "@mui/material";
import { Product } from "@/app/types/dataType";
import { memo, useState } from "react";
import ProductDetailDialog from "../Popup/ProductDetailDialog";

interface Props {
  products: Product[];
  selectedProducts: string[];
  handleSelectAll: () => void;
  handleSelectProduct: (id: string) => void;
  handleDeleteProduct: (id: string) => void;
}

export const ProductTableView = memo(function ProductTableView(props: Props) {
  const {
    products,
    selectedProducts,
    handleSelectAll,
    handleSelectProduct,
    handleDeleteProduct,
  } = props;
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);
  return (
    <div className="hidden overflow-hidden border rounded-md md:block font-oxygen">
      <ProductDetailDialog
        open={open}
        onClose={() => setOpen(false)}
        product={selectedProduct}
      />
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={
                    products.length > 0 &&
                    products
                      .map((p) => p.id)
                      .every((id) => selectedProducts.includes(id))
                  }
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead className="min-w-[250px]">Product</TableHead>
              <TableHead>Brand</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Create at</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedProducts.includes(product.id)}
                    onCheckedChange={() => handleSelectProduct(product.id)}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Image
                      src={product.imageUrl || "/images/no-image.png"}
                      alt={product.productTitle}
                      width={60}
                      height={60}
                      className="object-cover rounded-md size-24"
                    />
                    <div className="min-w-0">
                      <div className="font-bold">{product.productTitle}</div>
                      <div className="text-sm truncate text-muted-foreground">
                        {product.description?.substring(0, 50)}...
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{product.brand.BrandsTitle}</TableCell>
                <TableCell>{product.productType.ProductTypeTitle}</TableCell>
                <TableCell>
                  {product.createdAt
                    ? new Date(product.createdAt).toLocaleDateString()
                    : ""}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button className="w-8 h-8 p-0">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem
                        onClick={() => {
                          setSelectedProduct(product);
                          setOpen(true);
                        }}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Product
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="text-red-600"
                        onClick={() => handleDeleteProduct(product.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
});
