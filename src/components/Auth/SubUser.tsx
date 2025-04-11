import { SessionUser } from "@/app/types/session";
import { Button, Divider } from "@mui/material";
import { signOut } from "next-auth/react";
import React from "react";

interface SubUserProps {
  userData: SessionUser;
}

const SubUser = ({ userData }: SubUserProps) => {
  return (
    <div className="size-full space-y-2 font-oxygen">
      <div className="flex flex-col gap-3">
        <h1 className=" uppercase ">Welcome {userData?.name}</h1>

        <Button
          href={`/account`}
          size="small"
          variant="contained"
          color="secondary"
        >
          MY ACCOUNT
        </Button>
        <Button size="small" variant="contained">
          PROCEED TO CHECKOUT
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
      <div className="space-y-2">
        <p className="text-xs">
          Sign up for Shella updates to receive information about new arrivals,
          future events and special.
        </p>
      </div>
    </div>
  );
};

export default SubUser;
