"use client";
import { useStatsQuery } from "@/hooks/useChartQuery";
import { Skeleton } from "@mui/material";
import { useEffect, useState, ReactNode } from "react";

type StatCardProps = {
  title: string;
  endpoint: string; // API endpoint
  dataKey: string; // key trong object data trả về
  description?: string;
  icon?: ReactNode;
  className?: string;
};

export default function StatCard({
  title,
  endpoint,
  dataKey,
  description,
  icon,
  className = "text-white bg-emerald-500",
}: StatCardProps) {
  const { data, isLoading, isError } = useStatsQuery<{ [key: string]: number }>(
    title.toLowerCase().replace(/\s/g, "-"),
    endpoint
  );

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (data && typeof data[dataKey] === "number") {
      let start = 0;
      const end = data[dataKey];
      if (start === end) return;
      const stepTime = Math.max(20, 2000 / end);
      const timer = setInterval(() => {
        start += Math.ceil(end / 50);
        if (start >= end) {
          start = end;
          clearInterval(timer);
        }
        setCount(start);
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [data, dataKey]);

  if (isLoading) {
    return (
      <div
        className={`flex flex-col items-center justify-center max-w-sm p-6 shadow-lg rounded-xl ${className}`}
      >
        <div className="hidden mb-4 text-5xl md:block">
          <Skeleton width={60} height={60} />
        </div>
        <h3 className="text-xl font-bold">
          <Skeleton width={120} />
        </h3>
        <p className="mt-2 text-4xl font-extrabold">
          <Skeleton width={80} />
        </p>
        <p className="mt-1 text-xs text-center font-oxygen opacity-80">
          <Skeleton width={160} />
        </p>
      </div>
    );
  }
  if (isError || !data) {
    return (
      <div className="flex items-center justify-center p-4 text-center text-red-600 rounded-md shadow-sm bg-red-50">
        Error loading data for {title}. Please try again later.
      </div>
    );
  }
  return (
    <div
      className={`flex flex-col items-center justify-center max-w-sm p-6 shadow-lg rounded-xl ${className}`}
    >
      {icon && <div className="hidden mb-4 text-5xl md:block">{icon}</div>}
      <h3 className="text-xl ">{title}</h3>
      <p className="mt-2 text-4xl ">{count}</p>
      {description && (
        <p className="mt-1 text-xs text-center font-oxygen opacity-80">
          {description}
        </p>
      )}
    </div>
  );
}
