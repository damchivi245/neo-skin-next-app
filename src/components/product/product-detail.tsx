import Image from "next/image";
import React from "react";
import QuantityInput from "../ui/quantity-input";
import Button from "@mui/material/Button";
import ProductCarousel from "./products-carousel";
import { products } from "@/app/page";

type ProductProps = {
  productId: string;
};

const ProductDetail: React.FC<ProductProps> = ({ productId }) => {
  return (
    <div className="size-full space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-7 gap-6">
        <div className="col-span-3">
          <Image
            width={300}
            height={300}
            src="/images/banner.webp"
            alt="product-image"
            className="w-full h-96 object-cover"
          />
        </div>
        <div className="col-span-4 space-y-4">
          <div className="space-y-2">
            {" "}
            <h1 className="text-xl">Product Name {productId}</h1>
            <p className="text-lg font-oxygen">Price $</p>
          </div>
          <div className="flex gap-3 items-center justify-baseline">
            <QuantityInput />
            <Button
              className="w-full uppercase text-white"
              size="small"
              variant="contained"
              sx={{
                font: "inherit",
                color: "white",
              }}
            >
              Personalize / Buy
            </Button>
          </div>
          <div className="space-y-3 font-oxygen text-xs">
            <p>
              By purchasing you agree to our{" "}
              <span className="font-bold"> Terms and Conditions</span>
            </p>
            <ul className="list-disc pl-6">
              <li>Production time of 2 - 3 business days.</li>
              <li>International shipping takes 10-14 business days.</li>
            </ul>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold">Product Infomation</h2>
        <p className="text-gray-700 font-oxygen">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
          tincidunt, nunc et bibendum facilisis, nunc nisl aliquet nunc, nec
          aliquam nisl nunc eget nunc.
        </p>
      </div>

      <ProductCarousel products={products} />

      <div className="space-y-2">
        <h5 className="text-xl text-center font-bold">
          Product Specifications
        </h5>
        <div className="overflow-x-auto text-sm">
          <table className="min-w-full table-auto border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-300 font-bold">
                <th className="px-4 py-2 border-b border-gray-300 text-left">
                  Product Type
                </th>
                <th className="px-4 py-2 border-b border-gray-300 text-left">
                  Weight
                </th>
                <th className="px-4 py-2 border-b border-gray-300 text-left">
                  Dimensions
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-4 py-2 border-b border-gray-300">
                  Gaming Skins
                </td>
                <td className="px-4 py-2 border-b border-gray-300">7.00</td>
                <td className="px-4 py-2 border-b border-gray-300">
                  8.50 x 4.00 x 14.00
                </td>
              </tr>
              <tr className="bg-gray-300 font-bold">
                <td className="px-4 py-2 border-b border-gray-300">Color</td>
                <td className="px-4 py-2 border-b border-gray-300">SKU</td>
                <td className="px-4 py-2 border-b border-gray-300">
                  Availability
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b border-gray-300">Custom</td>
                <td className="px-4 py-2 border-b border-gray-300">
                  SKNCUSTOMSKPS5SMB
                </td>
                <td className="px-4 py-2 border-b border-gray-300">In Stock</td>
              </tr>
              <tr className="bg-gray-300 font-bold">
                <td className="px-4 py-2 border-b border-gray-300">Brand</td>
                <td className="px-4 py-2 border-b border-gray-300">
                  Model Compatibility
                </td>
                <td className="px-4 py-2 border-b border-gray-300">Material</td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b border-gray-300">Custom</td>
                <td className="px-4 py-2 border-b border-gray-300">
                  PS5 Slim Bundle
                </td>
                <td className="px-4 py-2 border-b border-gray-300">
                  Custom Decorated with a premium 3M vinyl
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
