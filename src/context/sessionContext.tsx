"use client";

import { createContext, useContext } from "react";
import { useSession } from "next-auth/react";

const SessionUserContext = createContext<ReturnType<typeof useSession> | null>(
  null
);

export const SessionUserProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const session = useSession({
    required: false,
  }); // chỉ gọi 1 lần
  return (
    <SessionUserContext.Provider value={session}>
      {children}
    </SessionUserContext.Provider>
  );
};

export const useSessionUser = () => {
  const context = useContext(SessionUserContext);
  if (!context)
    throw new Error("useSessionUser must be used inside SessionUserProvider");
  return context;
};
