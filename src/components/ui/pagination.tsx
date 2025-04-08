import React from "react";
import Pagination from "@mui/material/Pagination";

const PaginationComponent = () => {
  return (
    <div>
      <Pagination count={10} variant="outlined" color="primary" />
    </div>
  );
};

export default PaginationComponent;
