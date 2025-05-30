"use client";

import Login from "@/components/Auth/Login";
import SwipeableTemporaryDrawer from "../sidebar";

import SubUser from "@/components/Auth/SubUser";
import CustomIconButton from "@/components/ui/icon-button";
import { userBtn } from "./navbar";
import { useSessionUser } from "@/context/sessionContext";

export default function UserDrawer() {
  const { data: session } = useSessionUser();
  return (
    <SwipeableTemporaryDrawer
      title="My Account"
      trigger={<CustomIconButton button={userBtn} />}
      anchor="right"
    >
      <div className="w-[100vw] md:w-[43vw] p-2 ">
        {session?.user ? <SubUser userData={session.user} /> : <Login />}
      </div>
    </SwipeableTemporaryDrawer>
  );
}
