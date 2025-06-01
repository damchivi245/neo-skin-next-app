/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { Select, MenuItem, FormControl } from "@mui/material";
import ChartRenderer from "./ChartReusable/ChartRenderer"; // import component tái sử dụng
import { useStatsQuery } from "@/hooks/useChartQuery";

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

  const labels = data.map((d) => d.label);
  const values = data.map((d) => d.value);
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    hover: { mode: "nearest", intersect: true },
  };
  return (
    <div className="w-full p-1 border rounded-xl bg-emerald-500 border-emerald-500 flex flex-col items-center justify-center">
      <div className="flex items-center justify-between p-2 w-full">
        <h2 className="text-base md:text-xl text-white ">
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
      <div className="size-full">
        <ChartRenderer
          type="line"
          title=""
          labels={labels}
          datasets={[
            {
              label: "Total Revenue",
              data: values,
              borderColor: "#10b981",
              backgroundColor: "rgba(16, 185, 129, 0.2)",
              fill: true,
              tension: 0.3,
              pointRadius: 4,
            } as any,
          ]}
          isLoading={isLoading}
          isError={isError}
          options={options}
          size="h-80 w-full"
        />
      </div>
    </div>
  );
}
