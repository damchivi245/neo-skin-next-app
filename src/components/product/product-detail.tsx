import React, { useState } from "react";
import QuantityInput from "../ui/quantity-input";
import Button from "@mui/material/Button";
import ProductCarousel from "./products-carousel";
import { products } from "@/app/page";
import { Product } from "@/app/types/dataType";
import {
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Typography,
  Box,
} from "@mui/material";
import HoverZoomImage from "../Popup/HoverZoomImage";
import { formatCurrency } from "@/hooks/formatCurrency";
type ProductProps = {
  data: Product;
};

const ProductDetail: React.FC<ProductProps> = ({ data }) => {
  const [selectedVariantId, setSelectedVariantId] = useState("");

  return (
    <div className="size-full space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-7 gap-6">
        <div className="col-span-3">
          <HoverZoomImage
            width={1000}
            height={1000}
            className="w-full h-96 object-cover cursor-zoom-in"
            src={"/images/banner.webp"}
            alt={data.productTitle}
            scaleAmount={1.5}
            translateAmount={200}
            strength="strong"
          />
        </div>
        <div className="col-span-4 space-y-4">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold font-oxygen">
              {data.productTitle}
            </h1>
            <p className="text-lg font-oxygen">
              {formatCurrency(
                data.variants.find((v) => v.id === selectedVariantId)?.price ??
                  data.variants[0].price,
                "USD"
              )}
            </p>

            <div className="w-full">
              <Typography variant="subtitle1" fontWeight="bold">
                SELECT
              </Typography>
              <FormControl fullWidth>
                <RadioGroup
                  row
                  name="variant"
                  value={selectedVariantId}
                  onChange={(e) => setSelectedVariantId(e.target.value)}
                  sx={{
                    gap: 1,
                    flexWrap: "wrap",
                  }}
                >
                  {data.variants.map((variant) => (
                    <FormControlLabel
                      key={variant.id}
                      value={variant.id}
                      control={<Radio sx={{ display: "none" }} />}
                      label={
                        <Box
                          sx={{
                            minWidth: 100,
                            px: 2,
                            py: 1,
                            border: "2px solid",
                            borderColor:
                              selectedVariantId === variant.id
                                ? "primary.main"
                                : "grey.300",
                            borderRadius: 1,
                            textAlign: "center",
                            cursor: "pointer",

                            color:
                              selectedVariantId === variant.id
                                ? "primary.main"
                                : "text.primary",

                            transition: "all 0.2s",
                          }}
                        >
                          {variant.VariantTitle}
                        </Box>
                      }
                      sx={{ m: 0 }}
                    />
                  ))}
                </RadioGroup>
              </FormControl>
            </div>
          </div>

          <div className="flex gap-3 items-center justify-baseline">
            <QuantityInput onChange={(val) => console.log("Giá trị:", val)} />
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
        <p className="text-gray-700 font-oxygen">{data.description}</p>
      </div>

      <ProductCarousel products={products} />

      <div className="space-y-2 font-oxygen">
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
                  {data.productType.ProductTypeTitle}
                </td>
                <td className="px-4 py-2 border-b border-gray-300">
                  {data.variants.find((v) => v.id === selectedVariantId)
                    ?.grams || data.variants[0].grams}{" "}
                  grams
                </td>
                <td className="px-4 py-2 border-b border-gray-300">
                  {data.dimensions}
                </td>
              </tr>
              <tr className="bg-gray-300 font-bold">
                <td className="px-4 py-2 border-b border-gray-300">Color</td>
                <td className="px-4 py-2 border-b border-gray-300">SKU</td>
                <td className="px-4 py-2 border-b border-gray-300">
                  Requires Shipping
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b border-gray-300">
                  {data.Colors.map((color) => (
                    <p key={color.id}>{color.ColorTitle}</p>
                  ))}
                </td>
                <td className="px-4 py-2 border-b border-gray-300">
                  {data.variants.find((v) => v.id === selectedVariantId)?.sku ||
                    data.variants[0].sku}{" "}
                </td>
                <td className="px-4 py-2 border-b border-gray-300">
                  {data.variants.find((v) => v.id === selectedVariantId)
                    ?.requiresShipping || data.variants[0].requiresShipping
                    ? "Yes"
                    : "No"}
                </td>
              </tr>
              <tr className="bg-gray-300 font-bold">
                <td className="px-4 py-2 border-b border-gray-300">Brand</td>
                <td className="px-4 py-2 border-b border-gray-300">TAX able</td>
                <td className="px-4 py-2 border-b border-gray-300">Material</td>
              </tr>
              <tr>
                <td className="px-4 py-2 border-b border-gray-300">
                  {data.brand.BrandsTitle}
                </td>
                <td className="px-4 py-2 border-b border-gray-300">
                  {data.variants.find((v) => v.id === selectedVariantId)
                    ?.taxable || data.variants[0].taxable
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
    </div>
  );
};

export default ProductDetail;
