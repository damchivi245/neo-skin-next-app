"use client";

import Login from "@/components/Auth/Login";
import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import { useSessionContext } from "@/context/sessionContext";
import { Button, Divider } from "@mui/material";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MailIcon, UserIcon } from "lucide-react";
import Link from "next/link";

const UserProfilePage = () => {
  const [history, setHistory] = useState(false);
  const { data: session } = useSessionContext();

  return (
    <div className="min-h-screen px-4 py-4 space-y-6 container mx-auto">
      <CustomBreadcrumbs />

      {session ? (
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
                <div className="font-oxygen p-2 space-y-2 mx-36">
                  <Divider className="text-xl font-semibold">
                    Account Details
                  </Divider>
                  <div className="space-y-2">
                    <div className="text-gray-600 flex gap-2 items-center">
                      <UserIcon />
                      <p>{session.user.name}</p>
                    </div>
                    <div className="text-gray-600 flex gap-2 items-center">
                      <MailIcon />
                      <p>{session.user.email}</p>
                    </div>
                    <div className=" flex gap-2 items-center">
                      <Link
                        href={"/account/address"}
                        className="hover:underline cursor-pointer"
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
  );
};

export default UserProfilePage;
