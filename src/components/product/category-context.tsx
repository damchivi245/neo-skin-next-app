import React from "react";

interface CategoryContextProps {
  selectedProductTypes: string[];
  selectedBrands: string[];
  clearFilters: () => void;
  loadingProductTypes: boolean;
  loadingBrands: boolean;
}

const CategoryContext = ({
  selectedProductTypes,
  selectedBrands,
  clearFilters,
  loadingProductTypes,
  loadingBrands,
}: CategoryContextProps) => {
  return (
    <div className="px-6 py-4 space-y-2 rounded-md bg-zinc-200 font-oxygen">
      <h4 className="font-bold text-center uppercase">Selected Filters</h4>
      <div className="flex flex-wrap gap-2">
        {selectedProductTypes.map((type) => (
          <span key={type} className="px-2 py-1 text-xs bg-blue-200 rounded">
            {type}
          </span>
        ))}
        {selectedBrands.map((brand) => (
          <span key={brand} className="px-2 py-1 text-xs bg-green-200 rounded">
            {brand}
          </span>
        ))}
      </div>{" "}
      {(selectedProductTypes.length > 0 || selectedBrands.length > 0) && (
        <button
          className="text-sm cursor-pointer hover:underline"
          onClick={clearFilters}
          disabled={loadingProductTypes || loadingBrands}
        >
          Clear All
        </button>
      )}
    </div>
  );
};

export default CategoryContext;
