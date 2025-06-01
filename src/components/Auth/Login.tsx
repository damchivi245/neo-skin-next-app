"use client";
import { FcGoogle } from "react-icons/fc";
import { Button, Divider, TextField } from "@mui/material";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { signIn } from "next-auth/react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Register from "./Register";
import { toast } from "sonner";

const loginSchema = z.object({
  email: z.string().trim().email("Email is valid"),
  password: z.string().trim().min(6, "Password must more than 6 characters"),
});

type LoginForm = z.infer<typeof loginSchema>;

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    const res = await signIn("credentials", {
      ...data,
      redirect: false,
    });
    if (res?.error) {
      toast.error(res?.error);
    } else {
      toast.success("Login successfully");
    }
  };

  return (
    <div className="size-full">
      {!isSignUp ? (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-3 duration-300 animate-in fade-in"
        >
          <h1 className="text-lg">Sign in</h1>
          <div className="flex items-center gap-2 text-sm text-zinc-500 font-oxygen">
            Demo Account:
            <span className="text-zinc-400">
              test@gmail.com | admin@gmail.com | 123456
            </span>
          </div>
          <TextField
            label="Email"
            size="small"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
          <TextField
            label="Password"
            type="password"
            size="small"
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            color="secondary"
          >
            {isSubmitting ? "Signing in..." : "Sign in"}
          </Button>

          <Link
            className="text-sm cursor-pointer text-zinc-500 font-oxygen hover:underline"
            href={"#"}
          >
            Forgot Password?
          </Link>

          <Divider>or</Divider>

          <Button
            variant="outlined"
            color="secondary"
            onClick={() => signIn("google")}
            className="flex items-center gap-2"
            sx={{ textTransform: "none" }}
          >
            <FcGoogle size={20} />
            Sign in with Google
          </Button>

          <h1>Sign Up</h1>
          <Button
            variant="contained"
            onClick={() => setIsSignUp(true)}
            color="secondary"
          >
            Sign up now
          </Button>
        </form>
      ) : (
        <Register onSwitchToLogin={() => setIsSignUp(false)} />
      )}
    </div>
  );
};

export default Login;
