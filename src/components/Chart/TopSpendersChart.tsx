"use client";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useStatsQuery } from "@/hooks/useChartQuery";
import { Skeleton } from "@mui/material";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

type DataItem = {
  name: string;
  total: number;
};

export default function TopSpendersChart() {
  const { data, isLoading, isError } = useStatsQuery<DataItem[]>(
    "top-spenders",
    "/analytics/top-users-by-spending"
  );

  if (isLoading)
    return (
      <div className="w-full h-40">
        <Skeleton className="w-full min-h-full rounded-lg" />
      </div>
    );
  if (isError || !data)
    return (
      <div className="flex justify-center items-center border border-red-600 h-48 text-red-600 font-medium rounded-lg">
        Loading error. Please try again.
      </div>
    );
  const chartData = {
    labels: data.map((d) => d.name),
    datasets: [
      {
        label: "Tổng chi tiêu",
        data: data.map((d) => d.total),
        backgroundColor: "#10b981",
      },
    ],
  };

  const options = {
    indexAxis: "y" as const,
    plugins: {
      title: {
        display: true,
        text: "Top Spenders", // tiêu đề biểu đồ
        font: {
          size: 16,
        },
      },
    },
    layout: {
      padding: {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
      },
    },
    maintainAspectRatio: false,
    responsive: true,
  };

  return (
    <div className="p-4 border rounded-lg bg-emerald-50 border-emerald-300 ">
      <Bar data={chartData} options={options} height={160} />
    </div>
  );
}
