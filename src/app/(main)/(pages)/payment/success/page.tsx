/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getAuthAxios } from "@/lib/axiosAuth";
import useCartStore from "@/store/cartStore";
import { useClearUserCartMutation } from "@/hooks/useUserCartQuery";
import { toast } from "sonner";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function PaymentSuccess() {
  const router = useRouter();
  const { clearCart } = useCartStore();
  const clearCartMutation = useClearUserCartMutation();
  const [isPaymentProcessed, setIsPaymentProcessed] = useState(false);

  useEffect(() => {
    const capturePayment = async () => {
      if (isPaymentProcessed) return;
      setIsPaymentProcessed(true);

      const url = new URL(window.location.href);
      const paypalToken = url.searchParams.get("token");
      const stripeSessionId = url.searchParams.get("session_id");

      if (!paypalToken && !stripeSessionId) {
        toast.error("Invalid token payment");
        return;
      }

      try {
        const axios = await getAuthAxios();

        const requests = [];

        if (paypalToken) {
          requests.push(
            axios.post("/checkout/PayPal/capture", {
              orderId: paypalToken,
            })
          );
        }

        if (stripeSessionId) {
          requests.push(
            axios.post("/checkout/stripe/capture", {
              sessionId: stripeSessionId,
            })
          );
        }

        requests.push(clearCartMutation.mutateAsync());

        await Promise.all(requests);

        clearCart();
        router.push("/account");
      } catch (error: any) {
        toast.error(error?.message || "Payment failed");
      }
    };

    capturePayment();
  }, [router, clearCart, clearCartMutation, isPaymentProcessed]);

  return (
    <div className="w-full h-screen flex items-center justify-center ">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="text-center p-6 bg-white rounded-2xl shadow-xl max-w-sm w-full"
      >
        <motion.div className="flex justify-center mb-4">
          <CheckCircle className="text-emerald-500" size={64} />
        </motion.div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          Payment Successful!
        </h2>
        <p className="text-gray-600">Redirecting to your account...</p>
      </motion.div>
    </div>
  );
}
