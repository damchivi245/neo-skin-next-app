/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  Title,
  RadialLinearScale,
} from "chart.js";
import { Bar, Pie, Doughnut, Line, Radar, PolarArea } from "react-chartjs-2";
import { CircularProgress } from "@mui/material";

ChartJS.register(
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  Tooltip,
  Legend,
  Title
);

type ChartType = "bar" | "line" | "pie" | "doughnut" | "radar" | "polarArea";

interface ChartRendererProps {
  type: ChartType;
  title?: string;
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string | string[];
    fill?: boolean;
    tension?: number;
  }[];
  options?: object; // cho phép truyền options tuỳ chỉnh
  isLoading?: boolean;
  isError?: boolean;
  size?: string;
}

export default function ChartRenderer({
  type,
  title,
  labels,
  datasets,
  options,
  isLoading,
  isError,
  size = "w-full h-74",
}: ChartRendererProps) {
  if (isLoading)
    return (
      <div className={`flex items-center justify-center p-5 ${size}`}>
        <CircularProgress sx={{ color: "white" }} color="inherit" size={60} />
      </div>
    );

  if (isError)
    return (
      <div
        className={` ${size} flex justify-center items-center border bg-white  text-red-600 rounded-lg`}
      >
        Loading error. Please try again.
      </div>
    );

  const data = { labels, datasets };

  // Merged options: dùng options truyền vào + title nếu có
  const mergedOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: !!title,
        text: title,
        font: { size: 18 },
      },
      legend: {
        position: "bottom" as const,
      },
      ...((options && (options as any).plugins) || {}),
    },
    ...options,
  };

  const chartMap = {
    bar: <Bar data={data} options={mergedOptions} />,
    line: <Line data={data} options={mergedOptions} />,
    pie: <Pie data={data} options={mergedOptions} />,
    doughnut: <Doughnut data={data} options={mergedOptions} />,
    radar: <Radar data={data} options={mergedOptions} />,
    polarArea: <PolarArea data={data} options={mergedOptions} />,
  };

  return (
    <div
      className={`p-3 border rounded-lg bg-emerald-50 border-emerald-500 ${size}`}
    >
      {chartMap[type]}
    </div>
  );
}
