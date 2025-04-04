import { Button } from "@mui/material";
import React from "react";
import QuantityInput from "../ui/quantity-input";

const SubCart = () => {
  return (
    <div className="size-full">
      <div className="grid grid-cols-4">
        <div className="col-span-1">Img</div>
        <div className="col-span-3">
          <h6 className=" font-bold font-sm">Product Name</h6>
          <p className="text-gray-500 text-sm">size</p>{" "}
          <p className="text-gray-500 font-oxygen">Price</p>
          <div className="flex gap-2 items-center justify-between">
            <QuantityInput />
            <Button size="small" color="error">
              Remove
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubCart;
