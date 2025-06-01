"use client";

import { useStatsQuery } from "@/hooks/useChartQuery";
import ChartRenderer from "./ChartReusable/ChartRenderer";

type DataItem = {
  hasOrders: number;
  noOrders: number;
};

export default function UserOrderRatioChart() {
  const { data, isLoading, isError } = useStatsQuery<DataItem>(
    "users-order-ratio",
    "/analytics/users-order-ratio"
  );

  const labels = ["With Orders", "Without Orders"];
  const datasets = [
    {
      label: "User Ratio",
      data: data ? [data.hasOrders, data.noOrders] : [],
      backgroundColor: ["#10b981", "#d1d5db"],
      borderWidth: 1,
    },
  ];

  const options = {
    maintainAspectRatio: false,
    responsive: true,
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
    <div className="w-full p-1 border rounded-xl bg-emerald-500 border-emerald-300 flex flex-col items-center">
      <ChartRenderer
        type="doughnut"
        labels={labels}
        datasets={datasets}
        options={options}
        isLoading={isLoading}
        isError={isError}
        size="w-full h-56"
      />
    </div>
  );
}
