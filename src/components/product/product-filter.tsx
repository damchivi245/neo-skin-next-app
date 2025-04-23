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
import { useBrandsQuery, useProductTypesQuery } from "@/hooks/useProductsQuery";
import CategoryContext from "./category-context";

interface FilterProps {
  handleFilter: (selectedFilters: {
    productTypeId: string[];
    brandId: string[];
  }) => void;
}

const ProductFilter = ({ handleFilter }: FilterProps) => {
  const { data: productTypes, isLoading: loadingProductTypes } =
    useProductTypesQuery();
  const { data: brands, isLoading: loadingBrands } = useBrandsQuery();

  const [selectedProductTypes, setSelectedProductTypes] = useState<string[]>(
    []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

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

  useEffect(() => {
    const debounced = debounce(() => {
      handleFilter({
        productTypeId: selectedProductTypes,
        brandId: selectedBrands,
      });
    }, 300);

    debounced();
    return () => debounced.cancel();
  }, [selectedProductTypes, selectedBrands, handleFilter]);
  const selectedProductTypeTitles = selectedProductTypes
    .map((id) => productTypes?.data.find((t) => t.id === id)?.ProductTypeTitle)
    .filter(Boolean) as string[];

  const selectedBrandTitles = selectedBrands
    .map((id) => brands?.data.find((b) => b.id === id)?.BrandsTitle)
    .filter(Boolean) as string[];

  return (
    <Box className="space-y-4 text-gray-800 font-oxygen">
      <CategoryContext
        selectedProductTypes={selectedProductTypeTitles}
        selectedBrands={selectedBrandTitles}
        loadingProductTypes={loadingProductTypes}
        loadingBrands={loadingBrands}
        clearFilters={clearFilters}
      />
      <Box
        className="p-6 bg-zinc-200"
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "80vh",
          borderRadius: 2,
        }}
      >
        <Box sx={{ flex: 1, overflowY: "auto", overscrollBehavior: "contain" }}>
          {/* Product Types */}
          <FormControl component="fieldset" fullWidth>
            <Typography variant="subtitle2" fontWeight="bold" mb={1}>
              Product Types
            </Typography>
            <FormGroup>
              {loadingProductTypes
                ? Array.from({ length: 4 }).map((_, idx) => (
                    <Skeleton key={idx} height={32} width="80%" />
                  ))
                : productTypes?.data.map((type) => (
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
              {loadingBrands
                ? Array.from({ length: 4 }).map((_, idx) => (
                    <Skeleton
                      key={idx}
                      height={32}
                      width="80%"
                      sx={{ mb: 1 }}
                    />
                  ))
                : brands?.data.map((brandItem) => (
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
      </Box>
    </Box>
  );
};

export default ProductFilter;
