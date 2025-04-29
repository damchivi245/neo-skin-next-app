"use client";

import { getAuthAxios } from "@/lib/axiosAuth";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function PayPalSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const axios = getAuthAxios();

  useEffect(() => {
    const capturePayment = async () => {
      const orderId = searchParams.get("token"); // PayPal sẽ trả về ?token=orderId

      if (!orderId) {
        setError("Không tìm thấy orderId từ PayPal");
        setLoading(false);
        return;
      }

      try {
        await (await axios).post("/checkout/PayPal/capture", { orderId });
        router.replace("/success"); // chuyển hướng tới trang thành công
      } catch (err) {
        console.error("Lỗi xác nhận PayPal:", err);
        setError("Xác nhận thanh toán thất bại.");
      } finally {
        setLoading(false);
      }
    };

    capturePayment();
  }, [searchParams, router, axios]);

  if (loading) {
    return <div>Đang xác nhận thanh toán...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return null;
}
