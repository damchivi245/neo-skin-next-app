/* eslint-disable @typescript-eslint/no-explicit-any */
import { PayPalClient } from "./paypalClient";
import * as PayPal from "@paypal/checkout-server-sdk";
import { Category } from "@paypal/checkout-server-sdk/lib/orders/lib";
import { v4 as uuidv4 } from "uuid";

export async function createPayPalOrder(
  items: any[],
  currency: string,
  shipping: number,
  shippingType: string,
  shippingInfo: string,
  addressId?: string
) {
  const baseUrl = process.env.NEXT_PUBLIC_URL;
  const request = new PayPal.orders.OrdersCreateRequest();
  request.prefer("return=representation");

  // Tính tổng giá trị giỏ hàng
  const itemTotal = items.reduce((sum, item) => {
    return sum + item.amount * item.quantity;
  }, 0);

  const shippingFee = parseFloat(shipping.toFixed(2));

  const totalAmount = itemTotal + shippingFee;
  // Kiểm tra nếu tổng giỏ hàng là 0 hoặc âm
  if (totalAmount <= 0) {
    throw new Error(
      "Giỏ hàng không có sản phẩm hợp lệ hoặc tổng giá trị bằng 0."
    );
  }
  const invoiceId = uuidv4();

  // Tạo một purchaseUnit duy nhất cho toàn bộ giỏ hàng
  const purchaseUnit = {
    invoice_id: invoiceId,
    custom_id: shippingType,
    description: shippingInfo,
    reference_id: addressId || undefined,
    amount: {
      currency_code: currency,
      value: totalAmount.toFixed(2), // Tổng giá trị của giỏ hàng
      breakdown: {
        item_total: {
          currency_code: currency,
          value: itemTotal.toFixed(2),
        },
        shipping: {
          currency_code: currency,
          value: shippingFee.toFixed(2), // Nếu không có phí vận chuyển
        },
        handling: {
          currency_code: currency,
          value: "0.00", // Nếu không có phí xử lý
        },
        tax_total: {
          currency_code: currency,
          value: "0.00", // Nếu không có thuế
        },
        shipping_discount: {
          currency_code: currency,
          value: "0.00", // Nếu không có giảm giá vận chuyển
        },
        discount: {
          currency_code: currency,
          value: "0.00", // Nếu không có giảm giá
        },
        insurance: {
          currency_code: currency,
          value: "0.00", // Nếu không có bảo hiểm
        },
      },
    },
    items: items.map((item) => ({
      name: item.variant?.product?.productTitle || "No-product-name",
      unit_amount: {
        currency_code: currency,
        value: (
          item.variant?.discountedPrice ??
          (item.variant?.price || 0)
        ).toFixed(2),
      },
      quantity: item.quantity.toString(),
      category: "PHYSICAL_GOODS" as Category,
    })),
  };

  request.requestBody({
    intent: "CAPTURE",
    purchase_units: [purchaseUnit], // Gửi một purchaseUnit duy nhất
    application_context: {
      return_url: `${baseUrl}/payment/success`,
      cancel_url: `${baseUrl}/payment/cancel`,
    },
  });

  try {
    const response = await PayPalClient.execute(request);
    const approvalUrl = response.result.links.find(
      (link: { href: string; rel: string }) => link.rel === "approve"
    ).href;

    return { approvalUrl };
  } catch (error) {
    console.error("Error creating PayPal order:", error);
    throw new Error("Error creating PayPal order");
  }
}

export async function capturePaypalOrder(orderId: string) {
  const request = new PayPal.orders.OrdersCaptureRequest(orderId);
  request.prefer("return=representation");

  try {
    const response = await PayPalClient.execute(request);

    // Kiểm tra trạng thái 'COMPLETED' thay vì mã trạng thái HTTP
    if (response.result.status !== "COMPLETED") {
      throw new Error("PayPal capture failed: Status is not COMPLETED");
    }

    return response.result; // Trả về kết quả capture
  } catch (error) {
    console.error("Error capturing PayPal order:", error);
    throw new Error("Error capturing PayPal order");
  }
}
