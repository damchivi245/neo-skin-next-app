import { PaymentIcon } from "react-payment-icons";

const PaymentIcons = () => {
  return (
    <div className="flex gap-4">
      <PaymentIcon type="visa" />
      <PaymentIcon type="mastercard" />
      <PaymentIcon type="paypal" />
    </div>
  );
};

export default PaymentIcons;
