"use client";

import { useEffect, useState } from "react";
import { debounce } from "lodash";
import {
  Box,
  FormControl,
  Typography,
  FormGroup,
  Skeleton,
  FormControlLabel,
  Checkbox,
  Divider,
} from "@mui/material";
import { useProductStore } from "@/store/productStore";
import CategoryContext from "./category-context";

// ...
interface FilterProps {
  handleFilter: (selectedFilters: {
    productTypeId: string[];
    brandId: string[];
  }) => void;
}

const ProductFilter = ({ handleFilter }: FilterProps) => {
  const { productsType, fetchProductsTypes, brand, fetchBrands, loading } =
    useProductStore();

  const [selectedProductTypes, setSelectedProductTypes] = useState<string[]>(
    []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  useEffect(() => {
    fetchProductsTypes();
    fetchBrands();
  }, [fetchProductsTypes, fetchBrands]);

  const handleChange = (
    id: string,
    selected: string[],
    setSelected: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const clearFilters = () => {
    setSelectedProductTypes([]);
    setSelectedBrands([]);
    handleFilter({ productTypeId: [], brandId: [] });
  };

  // debounce apply filter mỗi khi selected thay đổi
  useEffect(() => {
    const debounced = debounce(() => {
      handleFilter({
        productTypeId: selectedProductTypes,
        brandId: selectedBrands,
      });
    }, 300);

    debounced();

    return () => {
      debounced.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProductTypes, selectedBrands]);

  return (
    <Box className="space-y-4 text-gray-800 font-oxygen">
      {/* Category Context */}
      <CategoryContext />

      {/* Filter Panel */}
      <Box
        className="p-6 bg-zinc-200"
        sx={{ display: "flex", flexDirection: "column", height: "80vh" }}
      >
        <Box sx={{ flex: 1, overflowY: "auto", overscrollBehavior: "contain" }}>
          {/* Product Types */}
          <FormControl component="fieldset" fullWidth>
            <Typography variant="subtitle2" fontWeight="bold" mb={1}>
              Product Types
            </Typography>
            <FormGroup>
              {loading
                ? Array.from({ length: 4 }).map((_, idx) => (
                    <Skeleton key={idx} height={32} width="80%" />
                  ))
                : productsType.map((type) => (
                    <FormControlLabel
                      key={type.id}
                      control={
                        <Checkbox
                          sx={{ p: 0.3 }}
                          checked={selectedProductTypes.includes(type.id)}
                          onChange={() =>
                            handleChange(
                              type.id,
                              selectedProductTypes,
                              setSelectedProductTypes
                            )
                          }
                        />
                      }
                      label={type.ProductTypeTitle}
                      sx={{
                        m: 0,
                        ".MuiTypography-root": { fontSize: "0.8rem" },
                      }}
                    />
                  ))}
            </FormGroup>
          </FormControl>

          <Divider sx={{ my: 2 }} />

          {/* Brands */}
          <FormControl component="fieldset" fullWidth>
            <Typography variant="subtitle2" fontWeight="bold">
              Brands
            </Typography>
            <FormGroup>
              {loading
                ? Array.from({ length: 4 }).map((_, idx) => (
                    <Skeleton
                      key={idx}
                      height={32}
                      width="80%"
                      sx={{ mb: 1 }}
                    />
                  ))
                : brand.map((brandItem) => (
                    <FormControlLabel
                      key={brandItem.id}
                      control={
                        <Checkbox
                          sx={{ p: 0.3 }}
                          checked={selectedBrands.includes(brandItem.id)}
                          onChange={() =>
                            handleChange(
                              brandItem.id,
                              selectedBrands,
                              setSelectedBrands
                            )
                          }
                        />
                      }
                      label={brandItem.BrandsTitle}
                      sx={{
                        m: 0,
                        ".MuiTypography-root": { fontSize: "0.8rem" },
                      }}
                    />
                  ))}
            </FormGroup>
          </FormControl>
        </Box>

        {/* Action buttons */}
        <Box mt={3} display="flex" flexDirection="column" gap={1}>
          <button
            className="text-sm cursor-pointer hover:underline"
            onClick={clearFilters}
            disabled={loading}
          >
            Clear All
          </button>
        </Box>
      </Box>
    </Box>
  );
};

export default ProductFilter;
