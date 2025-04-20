"use client";

import { Divider } from "@mui/material";

const OrderHistory = () => {
  return (
    <div className="space-y-4 text-center">
      <Divider className="text-xl font-semibold">Order History</Divider>
      <p className="text-gray-600">You havent placed any orders yet.</p>
    </div>
  );
};

export default OrderHistory;
