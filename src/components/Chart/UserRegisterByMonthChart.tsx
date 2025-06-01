"use client";

import { useStatsQuery } from "@/hooks/useChartQuery";
import ChartRenderer from "./ChartReusable/ChartRenderer";

type DataItem = {
  month: string;
  count: number;
};

export default function UserRegisterByMonthChart() {
  const {
    data = [],
    isLoading,
    isError,
  } = useStatsQuery<DataItem[]>(
    "users-per-month",
    "/analytics/users-per-month"
  );

  const labels = data.map((d) => d.month);
  const datasets = [
    {
      label: "Customers",
      data: data.map((d) => d.count),
      backgroundColor: "#10b981",
    },
  ];

  const options = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "Customer Register By Month",
        font: { size: 16 },
      },
      legend: {
        position: "bottom" as const,
      },
    },
    layout: {
      padding: 0,
    },
  };

  return (
    <div className="w-full p-1 border rounded-xl bg-emerald-500 border-emerald-300 flex flex-col items-center">
      <ChartRenderer
        type="bar"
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
