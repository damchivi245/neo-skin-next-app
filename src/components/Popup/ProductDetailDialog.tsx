"use client";

import { Dialog, DialogContent, DialogTitle } from "@mui/material";
import Image from "next/image";
import { Product } from "@/app/types/dataType";
import AlertDialog from "./custom-dialog";

interface Props {
  open: boolean;
  onClose: () => void;
  product: Product | null;
}

export default function ProductDetailDialog({ open, onClose, product }: Props) {
  if (!product) return null;

  return (
    <AlertDialog isOpen={open} onClose={onClose}>
      <DialogTitle>{product.productTitle}</DialogTitle>
      <DialogContent>
        <div className="flex flex-col gap-4">
          <Image
            src={product.imageUrl || "/images/no-image.png"}
            alt={product.productTitle}
            width={300}
            height={300}
            className="object-cover rounded-md"
          />
          <p className="text-sm">{product.description}</p>
          <p>
            <strong>Brand:</strong> {product.brand.BrandsTitle}
          </p>
          <p>
            <strong>Type:</strong> {product.productType.ProductTypeTitle}
          </p>
          <p>
            <strong>Created At:</strong>{" "}
            {product.createdAt
              ? new Date(product.createdAt).toLocaleDateString()
              : "N/A"}
          </p>
        </div>
      </DialogContent>
    </AlertDialog>
  );
}
