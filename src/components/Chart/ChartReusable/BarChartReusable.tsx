// components/BarChartReusable.tsx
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

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

type BarChartProps = {
  labels: string[];
  data: number[];
  title?: string;
  color?: string;
};

export default function BarChartReusable({
  labels,
  data,
  title = "Biểu đồ",
  color = "rgba(16, 185, 129, 0.7)", // emerald
}: BarChartProps) {
  return (
    <div>
      <h2 className="mb-2 text-lg font-semibold">{title}</h2>
      <Bar
        data={{
          labels,
          datasets: [
            {
              label: title,
              data,
              backgroundColor: color,
            },
          ],
        }}
        options={{
          responsive: true,
          plugins: {
            legend: {
              display: false,
            },
          },
        }}
      />
    </div>
  );
}
