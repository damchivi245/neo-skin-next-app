"use client";

import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { useStatsQuery } from "@/hooks/useChartQuery";

ChartJS.register(ArcElement, Tooltip, Legend);

type DataItem = {
  paypal: number;
  stripe: number;
};

export default function PaymentMethodChart() {
  const { data, isLoading, isError } = useStatsQuery<DataItem>(
    "payment-method",
    "/analytics/payment-method"
  );

  if (isLoading) return <p>Đang tải...</p>;
  if (isError || !data) return <p>Lỗi khi tải dữ liệu</p>;

  const chartData = {
    labels: ["PayPal", "Stripe"],
    datasets: [
      {
        data: [data.paypal, data.stripe],
        backgroundColor: ["#ff3d3d", "#10b981"],
        borderWidth: 1,
      },
    ],
  };
  const options = {
    responsive: true,

    plugins: {
      title: {
        display: true,
        text: "Payment Method Distribution", // tiêu đề biểu đồ
        font: {
          size: 16,
        },
      },
    },
  };
  return (
    <div className="w-full p-4 border rounded-lg bg-emerald-50 border-emerald-300">
      <Doughnut data={chartData} options={options} />
    </div>
  );
}
