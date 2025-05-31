"use client";

import { Line } from "react-chartjs-2";
import { useState } from "react";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { useStatsQuery } from "@/hooks/useChartQuery";
import { Select, MenuItem, FormControl, Skeleton } from "@mui/material";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

type DataItem = {
  label: string;
  value: number;
};

type Range = "day" | "week" | "month";

export default function RevenueChart() {
  const [range, setRange] = useState<Range>("month");

  const {
    data = [],
    isLoading,
    isError,
  } = useStatsQuery<DataItem[]>(
    `revenue-${range}`,
    `/analytics/revenue?range=${range}`
  );

  const chartData = {
    labels: data.map((d) => d.label),
    datasets: [
      {
        label: "Total Revenue",
        data: data.map((d) => d.value),
        borderColor: "#10b981",
        backgroundColor: "rgba(16, 185, 129, 0.2)",
        fill: true,
        tension: 0.3,
        pointRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    elements: {
      line: { borderWidth: 2 },
      point: { radius: 4, hoverRadius: 6 },
    },
    interaction: {
      mode: "index" as const,
      intersect: false,
    },
    hover: {
      mode: "nearest" as const,
      intersect: true,
    },
    plugins: {
      legend: { display: true },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (tickValue: string | number) => {
            const num =
              typeof tickValue === "number" ? tickValue : Number(tickValue);
            return `$${num.toLocaleString()}`;
          },
        },
      },
    },
  };

  if (isError)
    return <p className="text-red-500">Có lỗi xảy ra khi tải dữ liệu</p>;

  return (
    <div className="w-full p-4 rounded-xl border border-emerald-300 bg-emerald-50 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-emerald-600">
          Revenue Chart by {range}
        </h2>
        <FormControl size="small">
          <Select
            labelId="range-label"
            value={range}
            onChange={(e) => setRange(e.target.value as Range)}
            sx={{ minWidth: 120 }}
          >
            <MenuItem value="day">Day</MenuItem>
            <MenuItem value="week">Week</MenuItem>
            <MenuItem value="month">Month</MenuItem>
          </Select>
        </FormControl>
      </div>

      {isLoading ? (
        <Skeleton
          variant="rectangular"
          height={335}
          animation="wave"
          className="rounded-lg"
        />
      ) : (
        <div className="h-[60vh]  bg-emerald-200 p-4 rounded-lg border border-emerald-300">
          <Line data={chartData} options={options} />
        </div>
      )}
    </div>
  );
}
