"use client";
import { useStatsQuery } from "@/hooks/useChartQuery";
import ReusablePieChart from "./ChartReusable/ReusablePieChart";

type ProductCount = {
  brandId: string;
  brandName: string;
  productCount: number;
};

export default function ProductCountChart() {
  const { data, isLoading, isError } = useStatsQuery<ProductCount[]>(
    "product-count-by-brand",
    "/analytics/product-count-by-brand"
  );

  if (isLoading) return <p>Đang tải...</p>;
  if (isError) return <p>Có lỗi xảy ra</p>;
  if (!data?.length) return <p>Không có dữ liệu</p>;

  const chartData = data.map((item) => ({
    label: item.brandName,
    value: item.productCount,
  }));

  return (
    <div className="w-full h-full p-4 bg-white rounded-lg shadow-md">
      <ReusablePieChart title="Sản phẩm theo thương hiệu" data={chartData} />
    </div>
  );
}
