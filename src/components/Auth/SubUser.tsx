import { SessionUser } from "@/app/types/session";
import { Button, Divider } from "@mui/material";
import { signOut, useSession } from "next-auth/react";
import React from "react";
import { OrderTable } from "../table/OrderTable";
import { Order } from "@/app/types/dataType";
import { formatCurrency } from "@/hooks/formatCurrency";
import { useUserOrdersQuery } from "@/hooks/useOrderQuery";
import Link from "next/link";
import { Skeleton } from "@mui/material";

interface SubUserProps {
  userData: SessionUser;
}
const columns = [
  { label: "Order ID", render: (o: Order) => o.id },
  { label: "Status", render: (o: Order) => o.status },
  { label: "Total ($)", render: (o: Order) => formatCurrency(o.totalAmount) },
  {
    label: "Placed On",
    render: (o: Order) => new Date(o.createdAt).toLocaleDateString(),
  },
];

const SubUser = ({ userData }: SubUserProps) => {
  const { data: session } = useSession();
  const { data: orders = [], isLoading } = useUserOrdersQuery(
    session?.user.id || ""
  );
  const userOrders: Order[] = Array.isArray(orders) ? orders : [];

  return (
    <div className="space-y-2 size-full font-oxygen">
      <div className="flex flex-col gap-3">
        <h1 className="uppercase ">Welcome {userData?.name}</h1>

        <Button
          href={`/account`}
          size="small"
          variant="contained"
          color="secondary"
        >
          MY ACCOUNT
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
      <div className="flex gap-1 items-center justify-center flex-col w-full ">
        <p className="text-xs">
          Sign up for Shella updates to receive information about new arrivals,
          future events and special.
        </p>
        <Divider className="text-lg font-semibold text-center w-full">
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
                className="text-xs hover:underline cursor-pointer text-start w-full"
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
