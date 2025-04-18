import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  Typography,
  Divider,
  Skeleton,
} from "@mui/material";
import CategoryContext from "./category-context";
import { useProductStore } from "@/store/productStore";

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

  const applyFilters = () => {
    handleFilter({
      productTypeId: selectedProductTypes,
      brandId: selectedBrands,
    });
  };

  const clearFilters = () => {
    setSelectedProductTypes([]);
    setSelectedBrands([]);
    handleFilter({ productTypeId: [], brandId: [] });
  };

  return (
    <Box className="space-y-4 font-oxygen text-gray-800">
      <CategoryContext />

      <Box
        className="bg-zinc-200 p-6 "
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "80vh",
        }}
      >
        <Box sx={{ flex: 1, overflowY: "auto", overscrollBehavior: "contain" }}>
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
          <Button
            variant="contained"
            color="primary"
            size="small"
            onClick={applyFilters}
            fullWidth
            disabled={loading} // disable nút khi đang loading
          >
            Apply
          </Button>
          <Button
            variant="contained"
            color="secondary"
            size="small"
            onClick={clearFilters}
            fullWidth
            disabled={loading}
          >
            Clear All
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ProductFilter;
