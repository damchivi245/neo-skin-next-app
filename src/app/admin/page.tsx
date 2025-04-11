"use client";

import { withAuth } from "@/hoc/withAuth";
import React from "react";

const AminPage = () => {
  return <div>AminPage</div>;
};

export default withAuth(AminPage, ["admin"]);
