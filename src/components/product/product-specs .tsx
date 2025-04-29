// components/ProductSpecs.tsx
import { Product } from "@/app/types/dataType";
import React from "react";

interface ProductSpecsProps {
  data: Product | null;
  selectedVariantId: string;
}

const ProductSpecs: React.FC<ProductSpecsProps> = ({
  data,
  selectedVariantId,
}) => (
  <div className="space-y-3 size-full">
    <h5 className="text-xl font-bold text-center">Product Specifications</h5>
    <div className="overflow-x-auto text-sm">
      <table className="min-w-full border border-collapse border-gray-300 table-auto">
        <thead>
          <tr className="font-bold bg-gray-300">
            <th className="px-4 py-2 text-left border-b border-gray-300">
              Product Type
            </th>
            <th className="px-4 py-2 text-left border-b border-gray-300">
              Weight
            </th>
            <th className="px-4 py-2 text-left border-b border-gray-300">
              Dimensions
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="px-4 py-2 border-b border-gray-300">
              {data?.productType?.ProductTypeTitle}
            </td>
            <td className="px-4 py-2 border-b border-gray-300">
              {data?.variants.find((v) => v.id === selectedVariantId)?.grams ||
                data?.variants[0].grams}{" "}
              grams
            </td>
            <td className="px-4 py-2 border-b border-gray-300">
              {data?.dimensions}
            </td>
          </tr>
          <tr className="font-bold bg-gray-300">
            <td className="px-4 py-2 border-b border-gray-300">Color</td>
            <td className="px-4 py-2 border-b border-gray-300">SKU</td>
            <td className="px-4 py-2 border-b border-gray-300">
              Requires Shipping
            </td>
          </tr>
          <tr>
            <td className="px-4 py-2 border-b border-gray-300">
              {data?.Colors.map((color) => (
                <p key={color.id}>{color.ColorTitle}</p>
              ))}
            </td>
            <td className="px-4 py-2 border-b border-gray-300">
              {data?.variants.find((v) => v.id === selectedVariantId)?.sku ||
                data?.variants[0].sku}
            </td>
            <td className="px-4 py-2 border-b border-gray-300">
              {data?.variants.find((v) => v.id === selectedVariantId)
                ?.requiresShipping || data?.variants[0].requiresShipping
                ? "Yes"
                : "No"}
            </td>
          </tr>
          <tr className="font-bold bg-gray-300">
            <td className="px-4 py-2 border-b border-gray-300">Brand</td>
            <td className="px-4 py-2 border-b border-gray-300">Taxable</td>
            <td className="px-4 py-2 border-b border-gray-300">Material</td>
          </tr>
          <tr>
            <td className="px-4 py-2 border-b border-gray-300">
              {data?.brand?.BrandsTitle}
            </td>
            <td className="px-4 py-2 border-b border-gray-300">
              {data?.variants.find((v) => v.id === selectedVariantId)?.taxable
                ? "Yes"
                : "No"}
            </td>
            <td className="px-4 py-2 border-b border-gray-300">
              Custom Decorated with a premium
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

export default ProductSpecs;
