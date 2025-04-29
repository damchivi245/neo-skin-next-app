"use client";

import React, { useState } from "react";
import { Button, CircularProgress } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import { useFetchUserById } from "@/hooks/useUserQuery";
import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import PromoBanner from "@/components/Hero/PromoBanner";
import Login from "@/components/Auth/Login";
import AccountDetails from "@/components/Account/AccountDetails";
import OrderHistory from "@/components/Account/OrderHistory";
import { useSession } from "next-auth/react";

const UserProfilePage = () => {
  const [viewAccountDetails, setViewAccountDetails] = useState(false);
  const { data: session } = useSession();
  const { data: userDetail, isLoading } = useFetchUserById(
    session?.user.id || ""
  );
  if (isLoading) {
    return (
      <div className="flex items-center justify-center w-full h-screen bg-white">
        <CircularProgress size="4rem" />
      </div>
    );
  }

  return (
    <div className="size-full">
      <div className="container min-h-screen px-4 py-6 mx-auto space-y-6">
        <CustomBreadcrumbs />

        {userDetail ? (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-center">My Account</h1>

            <div className="flex justify-center gap-4">
              <Button
                variant="outlined"
                color={!viewAccountDetails ? "primary" : "secondary"}
                onClick={() => setViewAccountDetails(false)}
                size="small"
              >
                Order History
              </Button>
              <Button
                variant="outlined"
                color={viewAccountDetails ? "primary" : "secondary"}
                onClick={() => setViewAccountDetails(true)}
                size="small"
              >
                Account Details
              </Button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={viewAccountDetails ? "account" : "order"}
                initial={{ x: viewAccountDetails ? 100 : -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: viewAccountDetails ? -100 : 100, opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                {viewAccountDetails ? (
                  <AccountDetails user={userDetail} />
                ) : (
                  <OrderHistory />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <div className="h-[450px] mx-auto max-w-md">
            <Login />
          </div>
        )}
      </div>

      <PromoBanner />
    </div>
  );
};

export default UserProfilePage;
