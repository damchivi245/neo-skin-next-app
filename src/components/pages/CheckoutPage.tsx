"use client";

import Checkout from "@/components/Checkout/Checkout";
import Payment from "@/components/Checkout/Payment";
import Shipping from "@/components/Checkout/Shipping";
import Stepper from "@/components/Checkout/Stepper";
import { withAuth } from "@/hoc/withAuth";
import React from "react";

const CheckoutPageComponent = () => {
  return (
    <div className="w-full h-full">
      <Stepper
        initialStep={1}
        onStepChange={(step) => {
          console.log("Step changed to:", step);
        }}
        onFinalStepCompleted={() => console.log("All steps completed!")}
        backButtonText="Previous"
        nextButtonText="Next"
      >
        <div key="checkout-step">
          <Checkout />
        </div>

        <div key="shipping-step">
          <Shipping />
        </div>

        <div key="payment-step">
          <Payment />
        </div>
      </Stepper>
    </div>
  );
};

export default withAuth(CheckoutPageComponent, ["user"]);
