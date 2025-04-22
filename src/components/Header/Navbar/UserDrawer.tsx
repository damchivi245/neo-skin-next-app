"use client";

import Login from "@/components/Auth/Login";
import SwipeableTemporaryDrawer from "../sidebar";

import { useUserStore } from "@/store/userStore";
import SubUser from "@/components/Auth/SubUser";
import CustomIconButton from "@/components/ui/icon-button";
import { userBtn } from "./navbar";
import { useEffect } from "react";

export default function UserDrawer() {
  const { user, fetchUserById, loading } = useUserStore();

  useEffect(() => {
    if (!user && !loading) {
      fetchUserById();
    }
  }, [user, fetchUserById, loading]);
  return (
    <SwipeableTemporaryDrawer
      title="My Account"
      trigger={<CustomIconButton button={userBtn} />}
      anchor="right"
    >
      <div className="w-[80vw] md:w-[35vw] p-2">
        {user ? <SubUser userData={user} /> : <Login />}
      </div>
    </SwipeableTemporaryDrawer>
  );
}
