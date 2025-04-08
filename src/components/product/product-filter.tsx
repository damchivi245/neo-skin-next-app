import React from "react";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import CategoryContext from "./category-context";

const ProductFilter = () => {
  return (
    <div className="space-y-4">
      <CategoryContext />
      <div className="bg-slate-200 p-4 text-base">
        <div className="space-y-3">
          <h5>Product Category</h5>
          <div className="overflow-y-scroll h-74">
            <FormGroup>
              <FormControlLabel control={<Checkbox />} label="Required" />
              <FormControlLabel control={<Checkbox />} label="Required" />
              <FormControlLabel control={<Checkbox />} label="Required" />
              <FormControlLabel control={<Checkbox />} label="Required" />
              <FormControlLabel control={<Checkbox />} label="Required" />
              <FormControlLabel control={<Checkbox />} label="Required" />
              <FormControlLabel control={<Checkbox />} label="Required" />
              <FormControlLabel control={<Checkbox />} label="Required" />
              <FormControlLabel control={<Checkbox />} label="Required" />
              <FormControlLabel control={<Checkbox />} label="Required" />
            </FormGroup>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductFilter;
