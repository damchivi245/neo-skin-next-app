"use client";
import { useState } from "react";

// import CustomIconButton, { ButtonIconData } from "@/components/ui/icon-button";
import SwipeableTemporaryDrawer from "../sidebar";
import { IconButton } from "@mui/material";
import { TextField } from "@mui/material";
import IconTextButton, {
  ButtonIconTextData,
} from "@/components/ui/icon-text-button";
import { SearchIcon } from "lucide-react";
import { useProductsQuery } from "@/hooks/useProductsQuery";
import { debounce } from "lodash";
import ProductCarousel from "@/components/product/products-carousel";
import { X } from "lucide-react"; // icon nút xóa

const searchTextBtn: ButtonIconTextData = {
  trigger: "Search",
  btnColor: "inherit",
  btnSize: "small",
  variant: "text",
  icon: <SearchIcon />,
};
const debouncedFn = debounce((fn: (v: string) => void, value: string) => {
  fn(value);
}, 300);

export default function SearchDrawer() {
  const [search, setSearch] = useState("");

  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const handleChange = (value: string) => {
    setSearch(value);
    debouncedFn(setDebouncedSearch, value);
  };

  const { data: productsData } = useProductsQuery({
    filter: {
      productTitle: debouncedSearch,
    },
  });

  console.log("productsData", productsData);
  return (
    <SwipeableTemporaryDrawer
      title="Search Product"
      trigger={<IconTextButton button={searchTextBtn} />}
      anchor="top"
    >
      <div className="flex items-center justify-between h-full gap-1 mx-16 p-2">
        <TextField
          label="Search"
          placeholder="Placeholder"
          variant="standard"
          className="w-full"
          value={search}
          onChange={(e) => handleChange(e.target.value)}
        />
        {search && (
          <IconButton
            size="small"
            onClick={() => {
              setSearch("");
              setDebouncedSearch("");
            }}
          >
            <X size={18} />
          </IconButton>
        )}
      </div>
      {productsData?.data.length === 0 ? (
        <div className="text-xl text-zinc-400 flex items-center justify-center h-24 ">
          No product found.
        </div>
      ) : (
        <ProductCarousel products={productsData?.data} />
      )}
    </SwipeableTemporaryDrawer>
  );
}
