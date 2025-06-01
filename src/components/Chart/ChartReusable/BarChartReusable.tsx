// components/BarChartWrapper.tsx
"use client";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title
);

type BarChartReusableProps = {
  title: string;
  labels: string[];
  data: number[];
  color?: string;
};

export default function BarChartReusable({
  title,
  labels,
  data,
  color = "#10b981",
}: BarChartReusableProps) {
  const chartData = {
    labels,
    datasets: [
      {
        label: title,
        data,
        backgroundColor: color,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: title,
        font: { size: 16 },
      },
    },
  };

  return <Bar data={chartData} options={options} />;
}
