"use client";

import PaymentMethodSelect from "@/components/Checkout/PaymentMethodSelect";
import React, { useState } from "react";

const Payment = () => {
  const [payment, setPayment] = useState("credit");

  return (
    <div className="space-y-3 size-full">
      <div className="space-y-1">
        <h4 className="text-xl font-bold">Payment Method</h4>
        <p className="text-sm text-gray-500">
          All transactions are secure and encrypted.
        </p>
      </div>
      <div className="p-2 border border-emerald-400 rounded-xl">
        <PaymentMethodSelect value={payment} onChange={setPayment} />
      </div>
    </div>
  );
};

export default Payment;
