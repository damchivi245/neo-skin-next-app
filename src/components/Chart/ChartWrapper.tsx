/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useStatsQuery } from "@/hooks/useChartQuery";
import ReusablePieChart from "./ChartReusable/ReusablePieChart";
import { Skeleton } from "@mui/material";

type Props = {
  queryKey: string;
  api: string;
  title: string;
  nameField: string;
};

type Item = {
  [key: string]: any;
};

export default function ChartWrapper({
  queryKey,
  api,
  title,
  nameField,
}: Props) {
  const { data, isLoading, isError } = useStatsQuery<Item[]>(queryKey, api);

  if (isLoading)
    return (
      <div className="p-4 bg-white rounded-lg shadow-md">
        <Skeleton height={30} width={160} className="mb-4" />
        <Skeleton height={200} width={200} className="mx-auto" />
      </div>
    );
  if (isError) {
    return (
      <div className="flex items-center justify-center p-4 text-center text-red-600 rounded-md shadow-sm bg-red-50">
        Error loading data for {title}. Please try again later.
      </div>
    );
  }
  if (!data?.length)
    return (
      <p className="text-center text-gray-500">Không có dữ liệu cho {title}</p>
    );

  const chartData = data.map((item) => ({
    label: item[nameField],
    value: item.productCount,
  }));

  return <ReusablePieChart title={title} data={chartData} />;
}
