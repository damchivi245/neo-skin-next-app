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

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

type DataItem = {
  month: string;
  count: number;
};

export default function UserRegisterByMonthChart() {
  const { data, isLoading, isError } = useStatsQuery<DataItem[]>(
    "users-per-month",
    "/analytics/users-per-month"
  );

  if (isLoading) return <p>Đang tải...</p>;
  if (isError || !data) return <p>Lỗi khi tải dữ liệu</p>;

  const chartData = {
    labels: data.map((d) => d.month),
    datasets: [
      {
        label: "Customers",
        data: data.map((d) => d.count),
        backgroundColor: "#10b981",
      },
    ],
  };
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: "Customer Register By Month", // tiêu đề biểu đồ
        font: {
          size: 16,
        },
      },
    },
    layout: {
      padding: 0,
    },
  };
  return (
    <div className="p-2 border rounded-lg bg-emerald-50 border-emerald-300 size-full">
      <Bar data={chartData} options={options} />
    </div>
  );
}
