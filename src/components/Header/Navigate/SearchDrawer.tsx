"use client";

import CustomIconButton, { ButtonIconData } from "@/components/ui/icon-button";
import SwipeableTemporaryDrawer from "../sidebar";

import { TextField } from "@mui/material";
import IconTextButton, {
  ButtonIconTextData,
} from "@/components/ui/icon-text-button";
import { SearchIcon } from "lucide-react";
const searchTextBtn: ButtonIconTextData = {
  trigger: "Search",
  btnColor: "inherit",
  btnSize: "small",
  variant: "text",
  icon: <SearchIcon />,
};
const searchBtn: ButtonIconData = {
  btnColor: "inherit",
  btnSize: "small",
  icon: <SearchIcon />,
};

export default function SearchDrawer() {
  return (
    <SwipeableTemporaryDrawer
      title="Search Product"
      trigger={<IconTextButton button={searchTextBtn} />}
      anchor="top"
    >
      <div className="flex items-center justify-between h-16 gap-1 mx-16">
        <TextField
          label="Search"
          placeholder="Placeholder"
          variant="standard"
          className="w-full"
        />
        <CustomIconButton button={searchBtn} />
      </div>
    </SwipeableTemporaryDrawer>
  );
}
