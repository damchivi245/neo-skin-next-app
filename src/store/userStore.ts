import { User } from "@/app/types/dataType";
import { SessionUser } from "@/app/types/session";
import { create } from "zustand";

type State = {
  session: SessionUser | null;
  users: SessionUser[];
  user: User | null;
  loading: boolean;
  error: string | null;
  setSession: (session: SessionUser) => void;
  fetchSession: () => Promise<void>;
  fetchUsers: () => Promise<void>;
  fetchUserById: () => Promise<void>;
  setUser: (user: User | null) => void;
};

export const useUserStore = create<State>((set) => ({
  session: null,
  users: [],
  user: null,
  loading: false,
  error: null,
  setUser: (user) => set({ user }),
  setSession: (session: SessionUser) => set({ session }),
  fetchSession: async () => {},
  fetchUsers: async () => {},
  fetchUserById: async () => {},
}));
