import { FaBoxOpen } from "react-icons/fa";
import StatCard from "../Card/StatCard";
import ChartWrapper from "../Chart/ChartWrapper";
import { AiFillProduct } from "react-icons/ai";
import { Divider } from "@mui/material";
import RevenueChart from "@/components/Chart/RevenueChart";
import OrdersPerDayChart from "../Chart/OrdersPerDayChart";
import PaymentMethodChart from "../Chart/PaymentMethodChart";

const chartConfigs = [
  {
    queryKey: "product-count-by-brand",
    api: "/analytics/product-count-by-brand",
    title: "Products by Brand",
    nameField: "brandName",
  },
  {
    queryKey: "product-count-by-type",
    api: "/analytics/product-count-by-product-type",
    title: "Products by Type",
    nameField: "productTypeName",
  },
];

const cardConfigs = [
  {
    endpoint: "/analytics/total-products",
    title: "Total Products",
    dataKey: "totalProducts",
    description: "Total number of products in the system",
    icon: <FaBoxOpen />,
  },
  {
    endpoint: "/analytics/total-variants",
    title: "Total Variants",
    dataKey: "totalVariant",
    description: "Total number of variants in the system",
    icon: <AiFillProduct />,
  },
];

export default function Dashboard() {
  return (
    <div className="p-4 bg-white border rounded-lg size-full border-emerald-500">
      <Divider>Product Overview</Divider>{" "}
      {/* Thống kê tổng quan: tổng sản phẩm, biến thể */}
      <div className="grid grid-cols-1 gap-4 my-2 md:grid-cols-2 lg:grid-cols-4">
        {cardConfigs.map((config) => (
          <StatCard key={config.title} {...config} />
        ))}

        {chartConfigs.map((config) => (
          <ChartWrapper key={config.queryKey} {...config} />
        ))}
      </div>
      <Divider>Dashboard</Divider>
      <div className="grid grid-cols-1 gap-4 my-2 md:grid-cols-2 lg:grid-cols-6">
        <div className="col-span-1 md:col-span-2 lg:col-span-4">
          <RevenueChart />
        </div>
        <div className="flex flex-col items-center justify-start w-full col-span-1 gap-1 border md:col-span-2 lg:col-span-2 border-emerald-600 rounded-xl">
          <OrdersPerDayChart />
          <Divider className="w-full " />
          <PaymentMethodChart />
        </div>
      </div>
    </div>
  );
}
