import { FaBoxOpen } from "react-icons/fa";
import StatCard from "../Card/StatCard";
import ChartWrapper from "../Chart/ChartWrapper";
import { AiFillProduct } from "react-icons/ai";
import { Divider } from "@mui/material";
import RevenueChart from "@/components/Chart/RevenueChart";
import OrdersPerDayChart from "../Chart/OrdersPerDayChart";
import PaymentMethodChart from "../Chart/PaymentMethodChart";
import TopSpendersChart from "../Chart/TopSpendersChart";
import TopReviewersChart from "../Chart/TopReviewersChart";
import UserOrderRatioChart from "../Chart/UserOrderRatioChart";
import UserRegisterByMonthChart from "../Chart/UserRegisterByMonthChart";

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
    <div className="p-4 bg-white rounded-xl border border-emerald-500 w-full space-y-6">
      {/* Product Overview */}
      <div className="space-y-2">
        <Divider className="text-emerald-600 font-medium">
          Product Overview
        </Divider>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {cardConfigs.map((config) => (
            <StatCard key={config.title} {...config} />
          ))}
          {chartConfigs.map((config) => (
            <ChartWrapper key={config.queryKey} {...config} />
          ))}
        </div>
      </div>
      {/* Orders Dashboard */}
      <div className="space-y-2">
        <Divider className="text-emerald-600 font-medium">
          Orders Dashboard
        </Divider>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          <div className="col-span-1 md:col-span-2 lg:col-span-4">
            <RevenueChart />
          </div>
          <div className="flex flex-col gap-4 col-span-1 md:col-span-2 lg:col-span-2">
            <OrdersPerDayChart />
            <PaymentMethodChart />
          </div>
        </div>
      </div>
      {/* Customer Dashboard */}
      <div className="space-y-2">
        <Divider className="text-emerald-600 font-medium">
          Customer Dashboard
        </Divider>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          <div className="flex flex-col gap-4 col-span-1 md:col-span-2 lg:col-span-2">
            <UserOrderRatioChart />
            <UserRegisterByMonthChart />
          </div>
          <div className="flex flex-col gap-4 col-span-1 md:col-span-2 lg:col-span-4">
            <TopSpendersChart />
            <TopReviewersChart />
          </div>
        </div>
      </div>
    </div>
  );
}
