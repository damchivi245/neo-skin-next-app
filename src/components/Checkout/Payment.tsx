"use client";

import PaymentMethodSelect from "@/components/Checkout/PaymentMethodSelect";
import React, { useState } from "react";

const Payment = () => {
  const [payment, setPayment] = useState("credit");

  return (
    <div className="size-full space-y-3">
      <div className="space-y-1">
        <h4 className="text-xl font-bold">Payment Method</h4>
        <p className="text-sm text-gray-500">
          All transactions are secure and encrypted.
        </p>
      </div>

      <PaymentMethodSelect value={payment} onChange={setPayment} />
    </div>
  );
};

export default Payment;
