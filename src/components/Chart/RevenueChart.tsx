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
        borderColor: "rgb(16, 185, 129)",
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

  if (isError) {
    return <p>Có lỗi xảy ra khi tải dữ liệu</p>;
  }

  return (
    <div className="w-full p-2 border md:p-4 border-emerald-300 bg-emerald-500 rounded-xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base text-white uppercase md:text-2xl">
          Revenue Chart By {range}
        </h2>
        <FormControl size="small">
          <Select
            size="small"
            labelId="range-label"
            value={range}
            onChange={(e) => setRange(e.target.value as Range)}
            sx={{ color: "white" }}
          >
            <MenuItem value="day">Day</MenuItem>
            <MenuItem value="week">Week</MenuItem>
            <MenuItem value="month">Month</MenuItem>
          </Select>
        </FormControl>
      </div>
      {isLoading ? (
        <Skeleton variant="rectangular" height={300} animation="wave" />
      ) : (
        <div className="relative w-full h-[300px] md:h-[400px] p-1 border rounded-lg md:p-2 bg-emerald-50 border-emerald-300">
          <Line data={chartData} options={options} />
        </div>
      )}
    </div>
  );
}
