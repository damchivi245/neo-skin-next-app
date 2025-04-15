"use client";

import { withAuth } from "@/hoc/withAuth";
import { useUserStore } from "@/store/userStore";
import React, { useEffect } from "react";

const AminPage = () => {
  const { users, fetchUsers, loading, error } = useUserStore();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  if (loading) return <div>Đang tải...</div>;

  if (error) return <div style={{ color: "red" }}>{error}</div>;
  return (
    <div>
      {" "}
      <h2>Danh sách người dùng</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default withAuth(AminPage, ["admin"]);
