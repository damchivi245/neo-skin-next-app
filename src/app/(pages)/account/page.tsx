"use client";

import Login from "@/components/Auth/Login";
import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import { Button, Divider, CircularProgress } from "@mui/material";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MailIcon, UserIcon } from "lucide-react";
import Link from "next/link";
import { useUserStore } from "@/store/userStore";
import PromoBanner from "@/components/Hero/PromoBanner";

const UserProfilePage = () => {
  const [history, setHistory] = useState(false);
  const { user, loading, fetchUserById } = useUserStore();
  console.log("Check user", user);
  useEffect(() => {
    fetchUserById();
  }, [fetchUserById]);

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-screen bg-white">
        <CircularProgress />
      </div>
    );
  }

  return (
    <div className="size-full">
      {" "}
      <div className="container min-h-screen px-4 py-4 mx-auto space-y-6">
        <CustomBreadcrumbs />

        {user ? (
          <div className="space-y-4">
            <h1 className="text-3xl font-bold text-center">My Account</h1>

            <div className="flex justify-center gap-4">
              <Button
                variant={"outlined"}
                color={!history ? "primary" : "secondary"}
                onClick={() => setHistory(false)}
              >
                Order History
              </Button>
              <Button
                variant={"outlined"}
                color={!history ? "secondary" : "primary"}
                onClick={() => setHistory(true)}
              >
                Account Details
              </Button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={history ? "account" : "order"}
                initial={{ x: history ? 100 : -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: history ? -100 : 100, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                {history ? (
                  <div className="p-2 space-y-2 font-oxygen mx-36">
                    <Divider className="text-xl font-semibold">
                      Account Details
                    </Divider>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-gray-600">
                        <UserIcon />
                        <p>{user.name}</p>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MailIcon />
                        <p>{user.email}</p>
                      </div>
                      <div className="flex items-center gap-2 ">
                        <Link
                          href={"/account/address"}
                          className="cursor-pointer hover:underline"
                        >
                          View Your Addresses
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <Divider className="text-xl font-semibold">
                      Order History
                    </Divider>
                    <p className="text-gray-600">
                      You havent placed any orders yet.
                    </p>
                  </>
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
