"use client";

import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from "chart.js";
import { useStatsQuery } from "@/hooks/useChartQuery";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

type DataItem = {
  hasOrders: number;
  noOrders: number;
};

export default function UserOrderRatioChart() {
  const { data, isLoading, isError } = useStatsQuery<DataItem>(
    "users-order-ratio",
    "/analytics/users-order-ratio"
  );

  if (isLoading) return <p>Đang tải...</p>;
  if (isError || !data) return <p>Lỗi khi tải dữ liệu</p>;

  const chartData = {
    labels: ["With Orders", "Without Orders"],
    datasets: [
      {
        data: [data.hasOrders, data.noOrders],
        backgroundColor: ["#10b981", "#d1d5db"],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false, // cho phép thay đổi kích thước tùy ý
    responsive: true, // biểu đồ sẽ tự động điều chỉnh kích thước

    plugins: {
      title: {
        display: true,
        text: "Percentage of users with orders",
        font: { size: 16 },
      },
    },
    layout: {
      padding: 0,
    },
  };

  return (
    <div className="p-1 border rounded-lg size-full bg-emerald-50 border-emerald-300">
      <Doughnut data={chartData} options={options} />
    </div>
  );
}
