"use client";
import type { ChartOptions } from "chart.js";

import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

type ChartData = {
  label: string;
  value: number;
};

type Props = {
  title?: string;
  data: ChartData[];
};

export default function ReusablePieChart({ title = "Pie Chart", data }: Props) {
  const chartData = {
    labels: data.map((item) => item.label),
    datasets: [
      {
        label: "Quantity",
        data: data.map((item) => item.value),
        backgroundColor: [
          "#10B981",
          "#3B82F6",
          "#F59E0B",
          "#EF4444",
          "#8B5CF6",
          "#14B8A6",
          "#E11D48",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options: ChartOptions<"pie"> = {
    responsive: true,
  };
  return (
    <div className="w-full max-w-md p-2 border rounded-lg border-emerald-300 bg-emerald-100">
      <h2 className="text-xl text-center text-emerald-700 ">{title}</h2>
      <Pie data={chartData} options={options} />
    </div>
  );
}
