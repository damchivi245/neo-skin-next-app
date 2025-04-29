import { Product } from "@/app/types/dataType";
import { formatCurrency } from "@/hooks/formatCurrency";
import { Box } from "@mui/material";
import { EyeIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type ProductCardProps = {
  product: Product;
  onPreview: (product: Product) => void;
};

export const ProductCard = ({ product, onPreview }: ProductCardProps) => {
  const firstVariant = product.variants?.[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ scale: 1.02 }}
      className="overflow-hidden transition-shadow duration-400 bg-white border shadow-md hover:border-emerald-400 rounded"
    >
      <div className="relative overflow-hidden group">
        <Link href={`/products/${product.handle}`} className="block">
          <Image
            width={400}
            height={400}
            src={product.imageUrl || "/images/no-image.png"}
            alt={product.productTitle}
            className="object-cover w-full h-60 transition-transform group-hover:scale-105"
          />
        </Link>
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => onPreview(product)}
          className="absolute z-10 flex items-center justify-center p-1 transition-opacity bg-white rounded-full opacity-0 cursor-pointer inset-2 size-fit group-hover:opacity-100 hover:bg-emerald-400"
        >
          <EyeIcon size={20} />
        </motion.button>
      </div>

      <Box p={3} className="space-y-1">
        <Link
          href={`/products/${product.handle}`}
          className="block text-base font-semibold text-gray-800 truncate hover:text-emerald-600 transition-colors"
        >
          {product.productTitle}
        </Link>
        <div className="flex items-center justify-start gap-2">
          <p className="text-sm text-gray-600 line-through">
            {formatCurrency(firstVariant?.price || 0, "USD")}
          </p>
          <p className="text-sm font-bold text-red-600">
            {formatCurrency(firstVariant?.discountedPrice || 0, "USD")}
          </p>
        </div>
      </Box>
    </motion.div>
  );
};
