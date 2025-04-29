"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getAuthAxios } from "@/lib/axiosAuth";

export default function PaymentSuccess() {
  const router = useRouter();

  useEffect(() => {
    const capturePayment = async () => {
      const url = new URL(window.location.href);
      const paypalToken = url.searchParams.get("token"); // PayPal
      const stripeSessionId = url.searchParams.get("session_id"); // Stripe

      if (!paypalToken && !stripeSessionId) {
        console.error("Không tìm thấy token thanh toán (PayPal hoặc Stripe)");
        return;
      }

      try {
        const axios = await getAuthAxios();

        // Xử lý PayPal payment capture
        if (paypalToken) {
          const response = await axios.post("/checkout/PayPal/capture", {
            orderId: paypalToken,
          });
          console.log("PayPal Capture thành công", response.data);
        }

        // Xử lý Stripe payment capture
        if (stripeSessionId) {
          const response = await axios.post("/checkout/stripe/capture", {
            sessionId: stripeSessionId,
          });
          console.log("Stripe Capture thành công", response.data);
        }

        // Nếu cả hai đều thành công hoặc không có lỗi, chuyển hướng về tài khoản
        router.push("/account");
      } catch (error) {
        console.error("Lỗi khi capture thanh toán:", error);
      }
    };

    capturePayment();
  }, [router]);

  return (
    <div className="w-full h-screen p-6 text-xl text-center">
      Đang xác nhận thanh toán...
    </div>
  );
}
