/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";
import { signIn } from "next-auth/react";

export const registerAndLogin = async ({
  name,
  email,
  password,
}: {
  name: string;
  email: string;
  password: string;
}) => {
  try {
    await axios.post("/api/auth/register", { name, email, password });

    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    return { success: true };
  } catch (err: any) {
    return { success: false, message: err.response.data.error };
  }
};
