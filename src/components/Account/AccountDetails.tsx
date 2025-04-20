"use client";

import { MailIcon, UserIcon } from "lucide-react";
import { Divider } from "@mui/material";
import Link from "next/link";
import { User } from "@/app/types/dataType";

type AccountDetailsProps = {
  user: User;
};

const AccountDetails = ({ user }: AccountDetailsProps) => {
  return (
    <div className="p-2 space-y-4 font-oxygen mx-6 md:mx-36">
      <Divider className="text-xl font-semibold">Account Details</Divider>
      <div className="space-y-2 text-gray-600">
        <div className="flex items-center gap-2">
          <UserIcon />
          <p>{user.name}</p>
        </div>
        <div className="flex items-center gap-2">
          <MailIcon />
          <p>{user.email}</p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/account/address" className="hover:underline">
            View Your Addresses
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AccountDetails;
