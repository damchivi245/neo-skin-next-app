/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useMemo, useState, useCallback } from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import Image from "next/image";
import QuantInput from "../ui/input-quant";
import { Button } from "@mui/material";
import useCartStore from "@/store/cartStore";
import { formatCurrency } from "@/hooks/formatCurrency";
import {
  useClearUserCartMutation,
  useRemoveUserCartItemMutation,
  useUpdateUserCartItemMutation,
  useUserCartQuery,
} from "@/hooks/useUserCartQuery";
import { toast } from "sonner";
import Link from "next/link";
import { motion } from "framer-motion";
import isEqual from "lodash/isEqual";
import PaymentIcons from "../ui/PaymentIcons";
import { useSessionUser } from "@/context/sessionContext";

const paginationModel = { page: 0, pageSize: 5 };

const Cart = () => {
  const { data: session } = useSessionUser();
  const isGuest = !session;
  const updateCartItemMutation = useUpdateUserCartItemMutation();
  const removeCartItemMutation = useRemoveUserCartItemMutation();
  const clearCartMutation = useClearUserCartMutation();
  const { cart, clearCart, removeFromCart, updateCartItem } = useCartStore();
  const { data: userCart, isLoading } = useUserCartQuery(
    session?.user.id || ""
  );
  const currentCart = userCart || cart;
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [localQuantities, setLocalQuantities] = useState<
    Record<string, number>
  >({});

  const rows = useMemo(
    () =>
      currentCart?.items?.map((item) => ({
        id: item.id || item.variantId,
        product:
          item.customization.productTitle ||
          item.variant?.product?.productTitle,
        variant:
          item.customization.productTitle ||
          item.variant.VariantTitle ||
          "Unknown Product",
        image:
          item.customization.image ||
          item.variant?.product?.imageUrl ||
          "/images/no-image.png",
        price:
          (item.customization.price || item.variant.discountedPrice) > 0
            ? item.customization.price || item.variant.discountedPrice
            : item.customization.price || item.variant.price,
        quantity: item.quantity,
        total: item.totalPrice,
      })) || [],
    [currentCart]
  );
  const handleUpdateQuantity = useCallback(
    async (id: string, quantity: number) => {
      if (isGuest) {
        updateCartItem(id, quantity);
      } else {
        try {
          const res = await updateCartItemMutation.mutateAsync({
            id,
            quantity,
          });
          toast.success(res.message);
        } catch (error: any) {
          toast.error("Failed to update cart", error);
        }
      }
    },
    [isGuest, updateCartItem, updateCartItemMutation]
  );

  const handleRemove = useCallback(async () => {
    if (isGuest) {
      selectedRows.forEach(removeFromCart);
      setSelectedRows([]);
      return;
    }
    try {
      await Promise.all(
        selectedRows.map((id) =>
          removeCartItemMutation
            .mutateAsync({ id })
            .catch(() => toast.error(`Failed to remove item ${id}`))
        )
      );
      setSelectedRows([]);
    } catch {
      toast.error("Some items could not be removed");
    }
  }, [selectedRows, isGuest, removeFromCart, removeCartItemMutation]);

  const handleClear = useCallback(async () => {
    if (isGuest) {
      clearCart();
    } else {
      try {
        const res = await clearCartMutation.mutateAsync();
        toast.success(res.message);
      } catch (error: any) {
        toast.error("Failed to update cart", error);
      }
    }
  }, [isGuest, clearCart, clearCartMutation]);

  const columns: GridColDef[] = useMemo(
    () => [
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
            <p className="text-[12px] font-bold font-oxygen">
              {params.value} - {params.row.variant}
            </p>
          </div>
        ),
      },
      {
        field: "price",
        headerName: "Price",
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
        maxWidth: 150,
        renderCell: (params) => {
          const localValue =
            localQuantities[params.id as string] ?? params.value;
          return (
            <QuantInput
              value={localValue}
              onChange={(newValue) =>
                setLocalQuantities((prev) => ({
                  ...prev,
                  [params.id as string]: newValue,
                }))
              }
            />
          );
        },
      },
      {
        field: "total",
        headerName: "Total",
        maxWidth: 100,
        renderCell: (params) => (
          <p className="text-sm font-bold font-oxygen">
            {formatCurrency(params.value)}
          </p>
        ),
      },
    ],
    [localQuantities]
  );

  const handleBulkUpdate = useCallback(async () => {
    const changedItems = Object.entries(localQuantities).filter(([id, qty]) => {
      const original = currentCart?.items.find((item) => item.id === id);
      return original && !isEqual(original.quantity, qty);
    });

    await Promise.all(
      changedItems.map(([id, qty]) => handleUpdateQuantity(id, qty))
    );
  }, [localQuantities, currentCart, handleUpdateQuantity]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full h-full space-y-4"
    >
      <h3 className="text-4xl text-center">Shopping Cart</h3>
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="w-full h-full space-y-4 bg-white shadow-md rounded-xl">
          <Paper>
            <DataGrid
              rows={rows}
              columns={columns}
              loading={isLoading}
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
              }}
              onRowSelectionModelChange={(newSelection) =>
                setSelectedRows(newSelection as string[])
              }
            />
            <div className="flex flex-wrap justify-end gap-2 p-2">
              <motion.div whileHover={{ scale: 1.05 }}>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={handleBulkUpdate}
                  disabled={Object.keys(localQuantities).length === 0}
                >
                  Update Cart
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }}>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={handleRemove}
                  disabled={selectedRows.length === 0}
                >
                  Remove Selected
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }}>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={handleClear}
                  disabled={!currentCart?.items?.length}
                >
                  Clear All
                </Button>
              </motion.div>
            </div>
          </Paper>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full bg-white md:w-1/2"
        >
          <div className="flex flex-col items-start w-full gap-4 p-2">
            <h5 className="text-lg font-semibold text-gray-800">
              Cart Total <span>({currentCart?.itemCount})</span>
            </h5>
            <div className="w-full border-t border-gray-200" />
            <div className="w-full space-y-2">
              <h6 className="text-sm text-gray-600">SUBTOTAL</h6>
              <p className="text-2xl font-bold text-gray-900 font-oxygen">
                {formatCurrency(currentCart?.totalPrice || 0)}
              </p>
              <p className="text-xs text-gray-500 font-oxygen">
                Shipping calculated at checkout
              </p>
            </div>

            <Link href="/checkout" passHref legacyBehavior>
              <Button
                variant="contained"
                fullWidth
                sx={{ fontWeight: "bold", color: "white" }}
                size="large"
                disabled={!session || !currentCart?.itemCount}
              >
                PROCEED TO CHECKOUT
              </Button>
            </Link>
            <PaymentIcons />
          </div>
          <div className="flex items-center ư-full"> </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Cart;
