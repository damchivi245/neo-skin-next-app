import { withAuth } from "@/hoc/withAuth";
import React from "react";

const AdminPage = () => {
  return <div>AdminPage</div>;
};

export default withAuth(AdminPage, ["admin"]);
