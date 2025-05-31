"use client";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useStatsQuery } from "@/hooks/useChartQuery";
import zoomPlugin from "chartjs-plugin-zoom";
import { Skeleton } from "@mui/material";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  zoomPlugin
);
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
  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: " Total Orders Per Day", // tiêu đề biểu đồ
        font: {
          size: 16,
        },
      },
      // zoom: {
      //   zoom: {
      //     wheel: {
      //       enabled: true, // bật zoom bằng cuộn chuột
      //     },
      //     pinch: {
      //       enabled: true, // bật zoom trên cảm ứng (mobile)
      //     },
      //     mode: "x" as const, // zoom theo chiều ngang
      //   },
      //   pan: {
      //     enabled: true, // bật kéo (pan)
      //     mode: "x" as const,
      //   },
      // },
    },
    interaction: {
      mode: "index" as const,
      intersect: false,
    },
    hover: {
      mode: "nearest" as const,
      intersect: true,
    },
    scales: {
      x: {
        ticks: {
          maxTicksLimit: 10,
          maxRotation: 45,
          minRotation: 30,
        },
      },
    },
  };

  // Transform data to Chart.js format
  const chartData = {
    labels: data.map((item) => {
      const date = new Date(item.date);
      return `${date.getDate().toString().padStart(2, "0")}/${(
        date.getMonth() + 1
      )
        .toString()
        .padStart(2, "0")}`; // "dd/MM"
    }),
    datasets: [
      {
        label: "Orders",
        data: data.map((item) => item.count),
        fill: false,
        borderColor: "#10b981",
        tension: 0.1,
      },
    ],
  };

  return (
    <div className="w-full py-2 border rounded-lg bg-emerald-50 border-emerald-300 flex flex-col items-center">
      <Line data={chartData} options={options} />
    </div>
  );
}
