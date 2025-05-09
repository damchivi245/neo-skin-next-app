import Image from "next/image";

const PaymentIcons = () => {
  return (
    <div>
      <p className="text-xs mb-2">Accept payments via:</p>
      <div className="flex gap-4 items-center">
        <Image
          src="/images/visaLogo.png"
          alt="Visa"
          width={40}
          height={40}
          className="object-contain"
        />
        <Image
          src="/images/Mastercard-logo.svg"
          alt="Mastercard"
          width={40}
          height={40}
          className="object-contain"
        />
        <Image
          src="/images/PayPal.png"
          alt="PayPal"
          width={40}
          height={40}
          className="object-contain"
        />
      </div>
    </div>
  );
};

export default PaymentIcons;
