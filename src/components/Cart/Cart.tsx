import React from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import Image from "next/image";
import QuantInput from "../ui/input-quant";
import { Button } from "@mui/material";

const columns: GridColDef[] = [
  {
    field: "product",
    headerName: "Product",
    headerClassName: " font-fjalla-one",
    sortable: false,
    flex: 1,
    minWidth: 350,
    renderCell: (params) => (
      <div className="flex items-center gap-2 w-full">
        <Image
          src={params.row.image}
          alt={params.value}
          width={200}
          height={200}
          className="rounded object-cover"
        />
        <div className="w-fit">
          <p className="text-[12px] font-bold font-oxygen ">{params.value}</p>
        </div>
      </div>
    ),
  },
  {
    field: "price",
    headerName: "Price",
    headerClassName: " font-fjalla-one",
    cellClassName: "text-center",
    maxWidth: 80,
  },
  {
    field: "quantity",
    headerName: "Quantity",
    headerClassName: " font-fjalla-one",
    maxWidth: 80,

    type: "number",
    renderCell: (params) => (
      <QuantInput
        value={params.value}
        onChange={(newValue) => {
          params.api.updateRows([{ id: params.id, quantity: newValue }]);
        }}
      />
    ),
  },
  {
    field: "total",
    headerName: "Total",
    headerClassName: " font-fjalla-one",
    type: "number",
    maxWidth: 80,
  },
];

const rows = [
  {
    id: 1,
    product: " 1Product 11Product 1Product 1Product 1",
    image: "/images/banner.webp",
    price: 100,
    quantity: 2,
    total: 200,
  },
  {
    id: 2,
    product: "Product 2",
    image: "/images/banner.webp",
    price: 150,
    quantity: 1,
    total: 150,
  },
];

const paginationModel = { page: 0, pageSize: 5 };

const Cart = () => {
  return (
    <div className="w-full space-y-4 p-4">
      <h3 className="text-center text-4xl">Shopping Cart</h3>
      <div className="flex flex-col md:flex-row gap-4 ">
        <div className="w-full bg-white space-y-4  rounded-xl shadow-md">
          <Paper sx={{ height: 600, width: "100%" }}>
            <DataGrid
              rows={rows}
              columns={columns}
              initialState={{ pagination: { paginationModel } }}
              pageSizeOptions={[5, 10]}
              checkboxSelection
              disableColumnResize={true}
              rowHeight={100}
              sx={{
                border: 0,
                "& .MuiDataGrid-row": {
                  marginBottom: "10px",
                },
              }}
            />
          </Paper>
        </div>
        <div className="md:w-1/2 w-full bg-white ">
          <div className=" p-2 flex flex-col items-start gap-4 w-full">
            <h5 className="text-lg font-semibold text-gray-800">Cart Total</h5>
            <div className="w-full border-t border-gray-200" />
            <div className="space-y-2 w-full">
              <h6 className="text-sm text-gray-600">SUBTOTAL</h6>
              <p className="text-2xl font-bold font-oxygen text-gray-900">
                $350
              </p>
              <p className="text-xs font-oxygen text-gray-500">
                Shipping calculated at checkout
              </p>
            </div>
            <Button
              variant="contained"
              fullWidth
              sx={{
                fontWeight: "bold",
                color: "white",
              }}
              size="large"
            >
              PROCEED TO CHECKOUT
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
