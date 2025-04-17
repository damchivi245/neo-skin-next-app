import React, { useEffect, useState } from "react";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Button from "@mui/material/Button";
import CategoryContext from "./category-context";
import { useProductStore } from "@/store/productStore";

interface FilterProps {
  handleFilter: (selectedFilters: {
    productTypeId: string[];
    brandId: string[];
  }) => void;
}

const ProductFilter = ({ handleFilter }: FilterProps) => {
  const { productsType, fetchProductsTypes, brand, fetchBrands } =
    useProductStore();

  const [selectedProductTypes, setSelectedProductTypes] = useState<string[]>(
    []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  useEffect(() => {
    fetchProductsTypes();
    fetchBrands();
  }, [fetchProductsTypes, fetchBrands]);

  const handleProductTypeChange = (id: string) => {
    setSelectedProductTypes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBrandChange = (id: string) => {
    setSelectedBrands((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyFilters = () => {
    handleFilter({
      productTypeId: selectedProductTypes,
      brandId: selectedBrands,
    });
  };

  return (
    <div className="space-y-4 font-oxygen">
      <CategoryContext />
      <div className="bg-slate-200 p-4 text-base">
        <div className="space-y-3">
          <h5 className="text-xl font-bold">Product Category</h5>
          <div className="overflow-y-scroll h-74">
            <FormGroup title="Type">
              <h4 className="font-bold">Product types</h4>
              {productsType.map((type) => (
                <FormControlLabel
                  key={type.id}
                  control={
                    <Checkbox
                      checked={selectedProductTypes.includes(type.id)}
                      onChange={() => handleProductTypeChange(type.id)}
                    />
                  }
                  label={type.ProductTypeTitle}
                />
              ))}
            </FormGroup>
            <FormGroup title="Brand">
              <h4 className="font-bold">Brands</h4>
              {brand.map((brandItem) => (
                <FormControlLabel
                  key={brandItem.id}
                  control={
                    <Checkbox
                      checked={selectedBrands.includes(brandItem.id)}
                      onChange={() => handleBrandChange(brandItem.id)}
                    />
                  }
                  label={brandItem.BrandsTitle}
                />
              ))}
            </FormGroup>
          </div>

          {/* Nút Apply */}
          <Button
            variant="contained"
            color="primary"
            onClick={applyFilters}
            fullWidth
          >
            Apply Filter
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductFilter;
