"use client";

import { useSession } from "next-auth/react";
import { createContext, useContext } from "react";

const SessionContext = createContext<ReturnType<typeof useSession> | undefined>(
  undefined
);

export const SessionProviderCustom = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const session = useSession();
  return (
    <SessionContext.Provider value={session}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSessionContext = () => {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error(
      "useSessionContext must be used within SessionProviderCustom"
    );
  }
  return context;
};
