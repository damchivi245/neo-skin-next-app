import { v4 as uuidv4 } from "uuid";

type ItemInput = {
  name: string;
  amount: number;
  quantity: number;
};

type PayloadInput = {
  currency: string;
  items: ItemInput[];
};
export default function convertToPayPalPayload(payload: PayloadInput) {
  const { currency, items } = payload;

  const convertedItems = items.map((item) => ({
    name: item.name,
    unit_amount: {
      currency_code: currency.toUpperCase(),
      value: item.amount.toString(),
    },
    quantity: item.quantity.toString(),
    category: "PHYSICAL_GOODS", // hoặc "DIGITAL_GOODS" nếu sản phẩm số
  }));

  const total = items.reduce(
    (sum, item) => sum + item.amount * item.quantity,
    0
  );
  const invoiceId = uuidv4();

  return {
    intent: "CAPTURE",
    purchase_units: [
      {
        invoice_id: invoiceId,
        amount: {
          currency_code: currency.toUpperCase(),
          value: total.toString(),
          breakdown: {
            item_total: {
              currency_code: currency.toUpperCase(),
              value: total.toString(),
            },
          },
        },
        items: convertedItems,
      },
    ],
  };
}
