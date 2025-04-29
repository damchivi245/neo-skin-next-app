"use client";

import { XCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function PaymentCancel() {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="text-center p-6 bg-white rounded-2xl shadow-xl max-w-sm w-full"
      >
        <motion.div
          initial={{ rotate: -10 }}
          animate={{ rotate: 0 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="flex justify-center mb-4"
        >
          <XCircle className="text-red-500" size={64} />
        </motion.div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          Payment is cancel
        </h2>
        <p className="text-gray-600">
          Please try again or chose another payment method
        </p>
      </motion.div>
    </div>
  );
}
