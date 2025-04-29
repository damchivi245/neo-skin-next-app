declare module "react-payment-icons" {
  import * as React from "react";

  export interface PaymentIconProps {
    type: string;
    style?: React.CSSProperties;
    className?: string;
  }

  export const PaymentIcon: React.FC<PaymentIconProps>;
}
