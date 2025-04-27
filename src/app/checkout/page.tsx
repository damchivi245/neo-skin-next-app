"use client";

import Checkout from "@/components/Checkout/Checkout";
import Payment from "@/components/Checkout/Payment";
import Shipping from "@/components/Checkout/Shipping";
import Stepper, { Step } from "@/components/Checkout/Stepper";
import React from "react";

const CheckoutPage = () => {
  return (
    <div className="w-full h-full">
      <Stepper
        initialStep={1}
        onStepChange={(step) => {
          console.log(step);
        }}
        onFinalStepCompleted={() => console.log("All steps completed!")}
        backButtonText="Previous"
        nextButtonText="Next"
      >
        <Step key="checkout-step">
          <Checkout />
        </Step>

        <Step key="shipping-step">
          <Shipping />
        </Step>

        <Step key="payment-step">
          <Payment />
        </Step>

        {/* <Step key="thank-you-step">
          <h2>Thank for shopping</h2>
          <Image
            width={80}
            height={80}
            className="object-cover h-24 rounded-lg"
            src="/images/no-image.png"
            alt=""
          />
          <p>Custom step content!</p>
        </Step> */}
      </Stepper>
    </div>
  );
};

export default CheckoutPage;
