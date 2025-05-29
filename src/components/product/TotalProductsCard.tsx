"use client";
import { useStatsQuery } from "@/hooks/useChartQuery";
import { useEffect, useState } from "react";
import { FaBoxOpen } from "react-icons/fa";

type TotalProductsResponse = {
  totalProducts: number;
};

export default function TotalProductsCard() {
  const { data, isLoading, isError } = useStatsQuery<TotalProductsResponse>(
    "total-products",
    "/analytics/total-products"
  );

  // Animation count up đơn giản
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (data?.totalProducts) {
      let start = 0;
      const end = data.totalProducts;
      if (start === end) return;
      const stepTime = Math.max(20, 2000 / end);
      const timer = setInterval(() => {
        start += 100;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [data]);

  if (isLoading) return <div>Loading...</div>;
  if (isError || data === null) return <div>Error loading data</div>;

  return (
    <div className="flex flex-col items-center justify-center max-w-sm p-6 text-white shadow-lg rounded-xl bg-emerald-500 ">
      <FaBoxOpen className="mb-4 text-6xl" />
      <h3 className="text-2xl font-bold">Total Products</h3>
      <p className="mt-2 text-5xl font-extrabold">{count}</p>
      <p className="mt-1 text-sm opacity-80">
        Total number of products in the system
      </p>
    </div>
  );
}
