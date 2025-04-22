/* eslint-disable @typescript-eslint/no-explicit-any */

import { User } from "@/app/types/dataType";
import { SessionUser } from "@/app/types/session";
import { getAuthAxios } from "@/lib/axiosAuth";
import { getSession } from "next-auth/react";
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
  setSession: (session: SessionUser) => {
    set({ session });
  },
  fetchSession: async () => {
    const session = await getSession();
    if (session && session.user) {
      const sessionUser: SessionUser = {
        id: session.user.id,
        role: session.user.role,
        name: session.user.name,
        email: session.user.email,
      };
      set({ session: sessionUser, loading: false });
    } else {
      set({ session: null, loading: false });
    }
  },

  fetchUserById: async () => {
    try {
      set({ loading: true, error: null });
      const session = await getSession();
      console.log("session", session);
      if (!session?.user?.id) throw new Error("You are not login yet");

      const axios = await getAuthAxios();
      const res = await axios.get(`/users/${session.user.id}`);

      set({ user: res.data, loading: false });
    } catch (err: any) {
      const errorMessage =
        err?.response?.data?.error ||
        "Đã có lỗi xảy ra khi lấy thông tin người dùng";
      set({
        error: errorMessage,
        loading: false,
      });
    }
  },

  fetchUsers: async () => {
    try {
      set({ loading: true, error: null });
      const axios = await getAuthAxios();
      const res = await axios.get("/users");
      set({ users: res.data, loading: false });
    } catch (err: any) {
      const errorMessage =
        err?.response?.data?.error ||
        "Đã có lỗi xảy ra khi lấy danh sách người dùng";
      set({
        error: errorMessage,
        loading: false,
      });
    }
  },
}));
