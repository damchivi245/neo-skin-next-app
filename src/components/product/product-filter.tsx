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
    <Box className="space-y-6 font-oxygen" p={1}>
      <CategoryContext />

      <Box className="bg-slate-200 rounded-xl shadow p-6">
        <FormControl component="fieldset" fullWidth>
          <Typography variant="subtitle1" fontWeight="bold" mb={1}>
            Product Types
          </Typography>
          <FormGroup>
            {loading
              ? Array.from({ length: 4 }).map((_, idx) => (
                  <Skeleton key={idx} height={32} width="80%" sx={{ mb: 1 }} />
                ))
              : productsType.map((type) => (
                  <FormControlLabel
                    key={type.id}
                    control={
                      <Checkbox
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
                    sx={{ ".MuiTypography-root": { fontSize: "0.875rem" } }}
                  />
                ))}
          </FormGroup>
        </FormControl>

        <Divider sx={{ my: 3 }} />

        <FormControl component="fieldset" fullWidth>
          <Typography variant="subtitle1" fontWeight="bold" mb={1}>
            Brands
          </Typography>
          <FormGroup>
            {loading
              ? Array.from({ length: 4 }).map((_, idx) => (
                  <Skeleton key={idx} height={32} width="80%" sx={{ mb: 1 }} />
                ))
              : brand.map((brandItem) => (
                  <FormControlLabel
                    key={brandItem.id}
                    control={
                      <Checkbox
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
                    sx={{ ".MuiTypography-root": { fontSize: "0.875rem" } }}
                  />
                ))}
          </FormGroup>
        </FormControl>

        {/* Action buttons */}
        <Box mt={4} display="flex" flexDirection="column" gap={2}>
          <Button
            variant="outlined"
            color="primary"
            onClick={applyFilters}
            fullWidth
            disabled={loading} // disable nút khi đang loading
          >
            Apply
          </Button>
          <Button
            variant="outlined"
            color="error"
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
