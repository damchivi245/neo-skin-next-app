import { SessionUser } from "@/app/types/session";
import { Button, Divider } from "@mui/material";
import { signOut } from "next-auth/react";
import React from "react";
import { OrderTable } from "../table/OrderTable";
import { Order } from "@/app/types/dataType";
import { formatCurrency } from "@/hooks/formatCurrency";
import { useUserOrdersQuery } from "@/hooks/useOrderQuery";
import Link from "next/link";
import { Skeleton } from "@mui/material";
import { useSessionUser } from "@/context/sessionContext";

interface SubUserProps {
  userData: SessionUser;
}
const columns = [
  { label: "#", render: () => null },
  { label: "Shipping Type", render: (o: Order) => o.shippingType },
  {
    label: "Payment Method",
    render: (o: Order) =>
      o.stripePaymentIntentId
        ? "Stripe"
        : o.paypalOrderId
        ? "PayPal"
        : "Unknown",
  },
  { label: "Status", render: (o: Order) => o.status },
  {
    label: "Placed On",
    render: (o: Order) => new Date(o.createdAt).toLocaleDateString(),
  },
  { label: "Total ($)", render: (o: Order) => formatCurrency(o.totalAmount) },
];

const SubUser = ({ userData }: SubUserProps) => {
  const { data: session } = useSessionUser();
  const { data: orders = [], isLoading } = useUserOrdersQuery(session?.user.id);
  const userOrders: Order[] = Array.isArray(orders) ? orders : [];
  const isUser = session?.user.role !== "admin";
  return (
    <div className="space-y-2 size-full font-oxygen">
      <div className="flex flex-col gap-3">
        <h1 className="uppercase ">Welcome {userData?.name}</h1>

        <Button
          href={isUser ? `/account` : `/admin`}
          size="small"
          variant="contained"
          color="secondary"
        >
          {isUser ? " MY ACCOUNT" : "Dashboard"}
        </Button>
      </div>
      <Button
        size="small"
        color="secondary"
        variant="text"
        onClick={() => signOut()}
      >
        Sign out
      </Button>

      <Divider>NEWSLETTER</Divider>
      <div className="flex flex-col items-center justify-center w-full gap-1 ">
        <p className="text-xs">
          Sign up for Shella updates to receive information about new arrivals,
          future events and special.
        </p>
        <Divider className="w-full text-lg font-semibold text-center">
          Order History
        </Divider>
        {isLoading ? (
          <div className="w-full space-y-2">
            {[...Array(3)].map((_, idx) => (
              <div key={idx} className="flex gap-2">
                <Skeleton
                  variant="rectangular"
                  width="100%"
                  height={32}
                  className="flex-1"
                />
              </div>
            ))}
          </div>
        ) : (
          <>
            {orders?.length > 0 && (
              <Link
                className="w-full text-xs cursor-pointer hover:underline text-start"
                href="/account"
              >
                View detail
              </Link>
            )}
            <OrderTable data={userOrders} columns={columns} />
          </>
        )}
      </div>
    </div>
  );
};

export default SubUser;
