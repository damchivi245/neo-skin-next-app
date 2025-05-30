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

  return (
    <div className="flex flex-col items-center justify-center size-full">
      <h2 className="text-base">Payment Method Distribution</h2>
      <div className="p-2 size-52">
        {" "}
        <Doughnut data={chartData} />
      </div>
    </div>
  );
}
