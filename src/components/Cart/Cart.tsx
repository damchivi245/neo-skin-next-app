"use client";

import React, { useMemo } from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import Image from "next/image";
import QuantInput from "../ui/input-quant";
import { Button } from "@mui/material";
import useCartStore from "@/store/cartStore";
import { formatCurrency } from "@/hooks/formatCurrency";
import { useUserStore } from "@/store/userStore";

const columns: GridColDef[] = [
  {
    field: "product",
    headerName: "Product",
    headerClassName: "font-fjalla-one",
    sortable: false,
    flex: 1,
    minWidth: 350,
    renderCell: (params) => (
      <div className="flex items-center w-full gap-2">
        <Image
          src={params.row.image}
          alt={params.value}
          width={80}
          height={80}
          className="object-cover rounded"
        />
        <div className="w-fit">
          <p className="text-[12px] font-bold font-oxygen">
            {params.value} - {params.row.variant}
          </p>
        </div>
      </div>
    ),
  },
  {
    field: "price",
    headerName: "Price",
    cellClassName: "text-center",
    headerClassName: "font-fjalla-one",
    maxWidth: 100,
    renderCell: (params) => (
      <p className="w-full text-sm text-center font-oxygen">
        {formatCurrency(params.value)}
      </p>
    ),
  },
  {
    field: "quantity",
    headerName: "Quantity",
    headerClassName: "font-fjalla-one",
    maxWidth: 120,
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
    headerClassName: "font-fjalla-one",
    maxWidth: 100,
    renderCell: (params) => (
      <p className="text-sm font-bold font-oxygen">
        {formatCurrency(params.value)}
      </p>
    ),
  },
];

const paginationModel = { page: 0, pageSize: 5 };

const Cart = () => {
  const { cart } = useCartStore();
  const { user } = useUserStore();

  const currentCart = user?.cart || cart;
  console.log("currentCart", currentCart);
  const rows = useMemo(() => {
    return (
      currentCart?.items?.map((item) => ({
        id: item.id,
        product: item.variant.product.productTitle,
        variant: item.variant.VariantTitle,
        image: item.variant.product.imageUrl || "/images/no-image.png",
        price: item.variant.price,
        quantity: item.quantity,
        total: item.totalPrice,
      })) || []
    );
  }, [currentCart]);

  return (
    <div className="w-full space-y-4">
      <h3 className="text-4xl text-center">Shopping Cart</h3>
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="w-full space-y-4 bg-white shadow-md rounded-xl">
          <Paper sx={{ height: 600, width: "100%" }}>
            <DataGrid
              rows={rows}
              columns={columns}
              initialState={{ pagination: { paginationModel } }}
              pageSizeOptions={[5, 10]}
              checkboxSelection
              disableColumnResize
              rowHeight={100}
              sx={{
                border: 0,
                "& .MuiDataGrid-cell": {
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                },
                "& .MuiDataGrid-row": {
                  marginBottom: "10px",
                },
              }}
            />
          </Paper>
        </div>
        <div className="w-full bg-white md:w-1/2">
          <div className="flex flex-col items-start w-full gap-4 p-2">
            <h5 className="text-lg font-semibold text-gray-800">
              Cart Total <span>({currentCart?.itemCount})</span>
            </h5>
            <div className="w-full border-t border-gray-200" />
            <div className="w-full space-y-2">
              <h6 className="text-sm text-gray-600">SUBTOTAL</h6>
              <p className="text-2xl font-bold text-gray-900 font-oxygen">
                {formatCurrency(
                  currentCart?.totalPrice || currentCart?.totalDiscount || 0
                )}
              </p>
              <p className="text-xs text-gray-500 font-oxygen">
                Shipping calculated at checkout
              </p>
            </div>
            <Button
              variant="contained"
              fullWidth
              sx={{ fontWeight: "bold", color: "white" }}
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
