"use client";

import { useStatsQuery } from "@/hooks/useChartQuery";
import ChartRenderer from "./ChartReusable/ChartRenderer";

type DataItem = {
  paypal: number;
  stripe: number;
};

export default function PaymentMethodChart() {
  const { data, isLoading, isError } = useStatsQuery<DataItem>(
    "payment-method",
    "/analytics/payment-method"
  );

  const labels = ["PayPal", "Stripe"];
  const datasets = [
    {
      label: "Payment Method",
      data: [data?.paypal ?? 0, data?.stripe ?? 0],
      backgroundColor: ["#ff3d3d", "#10b981"],
      borderWidth: 1,
    },
  ];

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: "Payment Method Distribution",
        font: { size: 14 },
      },
    },
  };

  return (
    <div className="w-full p-1 border rounded-xl bg-emerald-500 border-emerald-300 flex flex-col items-center">
      <ChartRenderer
        type="doughnut"
        title="Phân bố phương thức thanh toán"
        labels={labels}
        datasets={datasets}
        options={options}
        isLoading={isLoading}
        isError={isError}
        size="w-full h-42"
      />
    </div>
  );
}
