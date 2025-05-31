/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import * as echarts from "echarts/core";
import { MapChart } from "echarts/charts";
import { TooltipComponent, VisualMapComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import { useStatsQuery } from "@/hooks/useChartQuery";
import { formatCurrency } from "@/hooks/formatCurrency";

const ReactECharts = dynamic(() => import("echarts-for-react"), { ssr: false });
echarts.use([MapChart, TooltipComponent, VisualMapComponent, CanvasRenderer]);

type DataRevenueItem = { country: string; totalAmount: number };
type DataOrderItem = { country: string; totalOrders: number };

export default function CombinedMap() {
  const [viewType, setViewType] = useState<"revenue" | "orders">("revenue");

  const [mapReady, setMapReady] = useState(false);

  const { data: revenueData = [], isLoading: loadingRevenue } =
    useStatsQuery<DataRevenueItem>(
      "revenue-by-country",
      "/analytics/revenue-by-country"
    );

  const { data: orderData = [], isLoading: loadingOrders } =
    useStatsQuery<DataOrderItem>(
      "orders-by-country",
      "/analytics/orders-by-country"
    );

  useEffect(() => {
    fetch("/maps/world.json")
      .then((res) => res.json())
      .then((mapJson) => {
        echarts.registerMap("world", mapJson);
        setMapReady(true);
      });
  }, []);

  const mergedData = useMemo(() => {
    const revenue = revenueData as DataRevenueItem[];
    const orders = orderData as DataOrderItem[];

    const map = new Map<
      string,
      { country: string; revenue: number; orders: number }
    >();

    revenue.forEach((item) => {
      map.set(item.country, {
        country: item.country,
        revenue: item.totalAmount,
        orders: 0,
      });
    });

    orders.forEach((item) => {
      const existing = map.get(item.country);
      if (existing) existing.orders = item.totalOrders;
      else {
        map.set(item.country, {
          country: item.country,
          revenue: 0,
          orders: item.totalOrders,
        });
      }
    });

    return Array.from(map.values());
  }, [revenueData, orderData]);

  const revenueValues = mergedData.map((d) => d.revenue ?? 0);
  const orderValues = mergedData.map((d) => d.orders ?? 0);
  const maxRevenue = Math.max(...revenueValues, 100);
  const maxOrders = Math.max(...orderValues, 100);

  const option = useMemo(() => {
    const isRevenue = viewType === "revenue";
    return {
      renderer: "canvas",
      tooltip: {
        trigger: "item",
        formatter: (params: any) => {
          const data = mergedData.find((d) => d.country === params.name);
          return `${params.name}<br/>
            Revenue: ${formatCurrency(data?.revenue || 0)}<br/>
           Orders: ${data?.orders || 0}`;
        },
      },
      visualMap: {
        min: 0,
        left: 10,
        top: 10,
        max: isRevenue ? maxRevenue : maxOrders,
        text: isRevenue ? ["High ", "Low"] : ["High ", "Low"],
        inRange: {
          color: isRevenue ? ["#f0f9e8", "#1a9850"] : ["#f7f4f9", "#762a83"],
        },
        calculable: true,
      },

      series: [
        {
          name: isRevenue ? "Revenue" : "Orders",
          type: "map",
          map: "world",
          roam: true,
          zoom: 1.2,
          scaleLimit: { min: 1, max: 8 },
          emphasis: { label: { show: true } },
          data: mergedData.map((d) => ({
            name: d.country,
            value: isRevenue ? d.revenue : d.orders,
          })),
        },
      ],
    };
  }, [mergedData, viewType, maxRevenue, maxOrders]);

  if (loadingRevenue || loadingOrders || !mapReady) {
    return <div>Loading...</div>;
  }

  return (
    <div className="w-full h-screen flex flex-col border border-emerald-500 rounded-lg ">
      <div className="p-2 text-white shadow text-xl text-center bg-emerald-500 border-b">
        Total Revenue & Orders By Country
      </div>
      {/* Nút chọn view */}
      <div className="p-2 bg-white shadow flex gap-2 font-oxygen">
        <button
          onClick={() => setViewType("revenue")}
          className={`px-4 py-2 rounded cursor-pointer active:bg-emerald-300 hover:bg-emerald-500 ${
            viewType === "revenue"
              ? "bg-emerald-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Revenue
        </button>
        <button
          onClick={() => setViewType("orders")}
          className={`px-4 py-2 rounded cursor-pointer active:bg-emerald-300 hover:bg-emerald-500 ${
            viewType === "orders"
              ? "bg-emerald-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Order
        </button>
      </div>

      {/* Bản đồ */}
      <div className="flex-1 touch-auto cursor-grab active:cursor-grabbing">
        <ReactECharts
          notMerge={true}
          opts={{ renderer: "canvas" }}
          option={option}
          style={{ height: "100%", width: "100%" }}
        />
      </div>
    </div>
  );
}
