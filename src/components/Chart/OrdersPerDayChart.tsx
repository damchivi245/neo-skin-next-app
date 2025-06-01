"use client";

import { useStatsQuery } from "@/hooks/useChartQuery";
import ChartRenderer from "./ChartReusable/ChartRenderer"; // import component tái sử dụng

type DataItem = {
  date: string;
  count: number;
};

export default function OrdersPerDayChart() {
  const {
    data = [],
    isLoading,
    isError,
  } = useStatsQuery<DataItem[]>(
    `total-orders-per-day`,
    `/analytics/total-orders-per-day`
  );

  const labels = data.map((item) => {
    const date = new Date(item.date);
    return `${date.getDate().toString().padStart(2, "0")}/${(
      date.getMonth() + 1
    )
      .toString()
      .padStart(2, "0")}`; // dd/MM
  });

  const values = data.map((item) => item.count);

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "Total Orders Per Day",
        font: {
          size: 16,
        },
      },
    },
    interaction: { mode: "index", intersect: false },
    hover: { mode: "nearest", intersect: true },
  };

  return (
    <div className="w-full p-1 border rounded-xl bg-emerald-500 border-emerald-300 flex flex-col items-center">
      <ChartRenderer
        type="line"
        labels={labels}
        datasets={[
          {
            label: "Orders",
            data: values,
            fill: false,
            borderColor: "#10b981",
            tension: 0.1,
          },
        ]}
        options={options}
        isLoading={isLoading}
        isError={isError}
        size="w-full h-45"
      />
    </div>
  );
}
