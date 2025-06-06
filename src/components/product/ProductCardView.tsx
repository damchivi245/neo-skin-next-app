"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@mui/material";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Eye, Edit, Trash2, MoreHorizontal } from "lucide-react";
import Image from "next/image";
import { Product } from "@/app/types/dataType";
import { memo } from "react";

interface Props {
  products: Product[];
  selectedProducts: string[];
  handleSelectProduct: (id: string) => void;
  handleDeleteProduct: (id: string) => void;
}

export const ProductCardView = memo(function ProductCardView({
  products,
  selectedProducts,
  handleSelectProduct,
  handleDeleteProduct,
}: Props) {
  return (
    <div className="space-y-1 lg:hidden w-full font-oxygen">
      {products.map((product) => (
        <Card key={product.id} className="p-2">
          <div className="flex items-center justify-center gap-1">
            <Checkbox
              checked={selectedProducts.includes(product.id)}
              onCheckedChange={() => handleSelectProduct(product.id)}
            />
            <Image
              src={product.imageUrl || "/images/no-image.png"}
              alt={product.productTitle}
              width={80}
              height={80}
              className="object-cover size-10 rounded-md"
            />
            <div className="w-full">
              <div className="flex items-start justify-between gap-1">
                <div className="w-full min-w-0">
                  <h3 className="text-sm font-bold">{product.productTitle}</h3>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button className="size-8 p-0">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem>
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
              </div>
              <div className="flex flex-col text-xs items-start gap-1">
                <p>{product.brand.BrandsTitle}</p>
                <p>{product.productType.ProductTypeTitle}</p>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">
                  {product.createdAt
                    ? new Date(product.createdAt).toLocaleDateString()
                    : ""}
                </span>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
});
