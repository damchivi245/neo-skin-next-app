"use client";

import { FaBoxOpen } from "react-icons/fa";
import StatCard from "../Card/StatCard";
import ChartWrapper from "../Chart/ChartWrapper";
import { AiFillProduct } from "react-icons/ai";
// import RevenueChart from "@/components/Chart/RevenueChart";
// import OrdersPerDayChart from "../Chart/OrdersPerDayChart";
// import PaymentMethodChart from "../Chart/PaymentMethodChart";
// import TopSpendersChart from "../Chart/TopSpendersChart";
// import TopReviewersChart from "../Chart/TopReviewersChart";
// import UserOrderRatioChart from "../Chart/UserOrderRatioChart";
// import UserRegisterByMonthChart from "../Chart/UserRegisterByMonthChart";
// import TotalReviewsByProductChart from "../Chart/TotalReviewByProductChart";
// import AvgRatingByProductTypeChart from "../Chart/AvgRatingByProductTypeChart";
// import RatingDistributeChart from "../Chart/RatingDistributeChart";
import SectionHeader from "../Header/SectionHeader";
import { List, Package, ShoppingCart, Users } from "lucide-react";

import dynamic from "next/dynamic";

const RevenueChart = dynamic(() => import("@/components/Chart/RevenueChart"), {
  ssr: false,
});
const OrdersPerDayChart = dynamic(() => import("../Chart/OrdersPerDayChart"), {
  ssr: false,
});
const PaymentMethodChart = dynamic(
  () => import("../Chart/PaymentMethodChart"),
  { ssr: false }
);
const TopSpendersChart = dynamic(() => import("../Chart/TopSpendersChart"), {
  ssr: false,
});
const TopReviewersChart = dynamic(() => import("../Chart/TopReviewersChart"), {
  ssr: false,
});
const UserOrderRatioChart = dynamic(
  () => import("../Chart/UserOrderRatioChart"),
  { ssr: false }
);
const UserRegisterByMonthChart = dynamic(
  () => import("../Chart/UserRegisterByMonthChart"),
  { ssr: false }
);
const TotalReviewsByProductChart = dynamic(
  () => import("../Chart/TotalReviewByProductChart"),
  { ssr: false }
);
const AvgRatingByProductTypeChart = dynamic(
  () => import("../Chart/AvgRatingByProductTypeChart"),
  { ssr: false }
);
const RatingDistributeChart = dynamic(
  () => import("../Chart/RatingDistributeChart"),
  { ssr: false }
);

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
    <div className="p-4 space-y-6 border bg-slate-50 rounded-xl border-emerald-500 size-full">
      {/* Product Overview */}
      <div className="p-4 space-y-4 bg-white rounded-lg shadow-sm">
        <SectionHeader
          title="Product Overview"
          description="Monitor your product catalog and inventory"
          icon={<Package className="w-5 h-5" />}
          color="bg-blue-500"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {cardConfigs.map((config) => (
            <StatCard key={config.title} {...config} />
          ))}
          {chartConfigs.map((config) => (
            <ChartWrapper key={config.queryKey} {...config} />
          ))}
        </div>
      </div>

      {/* Orders Dashboard */}
      <div className="p-4 space-y-4 bg-white rounded-lg shadow-sm">
        <SectionHeader
          title="Orders "
          description="Track sales performance and revenue trends"
          icon={<ShoppingCart className="w-5 h-5" />}
          color="bg-emerald-500"
        />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-6">
          <div className="col-span-1 md:col-span-2 lg:col-span-4 ">
            <RevenueChart />
          </div>
          <div className="flex flex-col col-span-1 gap-3 md:col-span-2 lg:col-span-2">
            <OrdersPerDayChart />
            <PaymentMethodChart />
          </div>
        </div>
      </div>

      {/* Customer Dashboard */}
      <div className="p-4 space-y-4 bg-white rounded-lg shadow-sm">
        <SectionHeader
          title="Customer "
          description="Analyze customer behavior and engagement"
          icon={<Users className="w-5 h-5" />}
          color="bg-purple-500"
        />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-6">
          <div className="flex flex-col col-span-1 gap-3 md:col-span-2 lg:col-span-2">
            <UserOrderRatioChart />
            <UserRegisterByMonthChart />
          </div>
          <div className="flex flex-col col-span-1 gap-3 md:col-span-2 lg:col-span-4">
            <TopSpendersChart />
            <TopReviewersChart />
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4 bg-white rounded-lg shadow-sm">
        <SectionHeader
          title="Reviews"
          description="Analyze customer behavior and engagement"
          icon={<List className="w-5 h-5" />}
          color="bg-orange-500"
        />
        <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col col-span-2 gap-3">
            <TotalReviewsByProductChart />
            <RatingDistributeChart />
          </div>
          <div className="flex flex-col col-span-1">
            <AvgRatingByProductTypeChart />
          </div>
        </div>
      </div>
    </div>
  );
}
