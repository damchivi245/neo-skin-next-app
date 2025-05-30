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
  name: string;
  reviews: number;
};

export default function TopReviewersChart() {
  const { data, isLoading, isError } = useStatsQuery<DataItem[]>(
    "top-reviewers",
    "/analytics/top-reviewers"
  );

  if (isLoading) return <p>Đang tải...</p>;
  if (isError || !data) return <p>Lỗi khi tải dữ liệu</p>;

  const chartData = {
    labels: data.map((d) => d.name),
    datasets: [
      {
        label: "Quanity of Reviews",
        data: data.map((d) => d.reviews),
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
        text: "Top Reviewers", // tiêu đề biểu đồ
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
  };

  return (
    <div className="p-5 border rounded-lg bg-emerald-50 border-emerald-300">
      <Bar data={chartData} options={options} />
    </div>
  );
}
