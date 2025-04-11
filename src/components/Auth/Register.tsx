"use client";
import { Button, TextField } from "@mui/material";
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

type RegisterProps = {
  onSwitchToLogin: () => void;
};

const registerSchema = z
  .object({
    email: z.string().email("Email is valid"),
    password: z.string().min(6, "Password must more than 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password is not match",
    path: ["confirmPassword"],
  });

type RegisterForm = z.infer<typeof registerSchema>;

const Register: React.FC<RegisterProps> = ({ onSwitchToLogin }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: RegisterForm) => {
    console.log("📦 Register data:", data);
    // TODO: Gọi API đăng ký
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 animate-in fade-in duration-300"
    >
      <h1 className="text-lg font-semibold">Sign up</h1>
      <div className="flex flex-col gap-3">
        <TextField
          fullWidth
          label="Email"
          type="email"
          size="small"
          {...register("email")}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          size="small"
          {...register("password")}
          error={!!errors.password}
          helperText={errors.password?.message}
        />

        <TextField
          fullWidth
          label="Confirm Password"
          type="password"
          size="small"
          {...register("confirmPassword")}
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
        />
      </div>

      <Button
        fullWidth
        type="submit"
        disabled={isSubmitting}
        color="secondary"
        variant="contained"
      >
        {isSubmitting ? "Signing Up..." : "Sign Up"}
      </Button>

      <p
        className="text-sm text-zinc-500 font-oxygen cursor-pointer hover:underline"
        onClick={onSwitchToLogin}
      >
        Already have an account? Log in
      </p>
    </form>
  );
};

export default Register;
