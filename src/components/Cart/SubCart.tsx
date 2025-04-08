import { Button } from "@mui/material";
import React from "react";
import QuantityInput from "../ui/quantity-input";

const SubCart = () => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-6 gap-4 items-start w-full">
        {/* Image */}
        <div className="col-span-2">
          <div className="aspect-square bg-gray-200 rounded-md flex items-center justify-center">
            Img
          </div>
        </div>

        {/* Info + Actions */}
        <div className="col-span-4 flex flex-col justify-between h-full">
          <div className="space-y-1">
            <h6 className="font-bold text-sm">Product</h6>
            <p className="text-gray-500 text-xs">Size</p>
            <p className="text-gray-500 font-oxygen text-xs">
              1 x <span className="text-sm font-medium text-black">Price</span>
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col items-start justify-between gap-1 pt-2">
            <Button size="small" color="error">
              Remove
            </Button>
            <div className="w-full">
              <QuantityInput />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubCart;
