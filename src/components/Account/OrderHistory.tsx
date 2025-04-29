"use client";

import { Order } from "@/app/types/dataType";
import { formatCurrency } from "@/hooks/formatCurrency";
import { useUserOrdersQuery } from "@/hooks/useOrderQuery";
import { Divider } from "@mui/material";
import { useSession } from "next-auth/react";
import { OrderTable } from "../table/OrderTable";

const columns = [
  { label: "Order ID", render: (o: Order) => o.id },
  { label: "Status", render: (o: Order) => o.status },
  { label: "Total ($)", render: (o: Order) => formatCurrency(o.totalAmount) },
  {
    label: "Placed On",
    render: (o: Order) => new Date(o.createdAt).toLocaleDateString(),
  },
  { label: "Shipping Info", render: (o: Order) => o.shippingInfo },
  { label: "Shipping Type", render: (o: Order) => o.shippingType },
  {
    label: "Payment Method",
    render: (o: Order) =>
      o.stripePaymentIntentId
        ? "ZaloPay"
        : o.paypalOrderId
        ? "PayPal"
        : "Unknown",
  },
];

const OrderHistory = () => {
  const { data: session } = useSession();
  const { data: orders = [], isLoading } = useUserOrdersQuery(
    session?.user.id || ""
  );
  const userOrders: Order[] = Array.isArray(orders) ? orders : [];
  console.log("userOrders", userOrders);
  if (isLoading) {
    return (
      <div className="space-y-4 text-center">
        <Divider className="text-xl font-semibold">Order History</Divider>
        <p className="text-gray-600">Loading your order history...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <Divider className="text-xl font-semibold text-center">
        Order History
      </Divider>

      {userOrders.length === 0 ? (
        <p className="text-center text-gray-600">
          You haven&apos;t placed any orders yet.
        </p>
      ) : (
        <OrderTable data={userOrders} columns={columns} />
      )}
    </div>
  );
};

export default OrderHistory;
