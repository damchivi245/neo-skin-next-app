"use client";
import { FcGoogle } from "react-icons/fc";
import { Button, Divider, TextField } from "@mui/material";
import Link from "next/link";
import React, { useState } from "react";
import { signIn } from "next-auth/react"; // ✅ import signIn

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div className="flex flex-col gap-3 w-full p-2">
      {!isSignUp ? (
        <>
          <h1 className="text-lg">Sign in</h1>
          <TextField
            required
            id="email"
            label="Email"
            variant="outlined"
            placeholder="Your Email Address"
            type="email"
            size="small"
          />
          <TextField
            required
            id="password"
            label="Password"
            variant="outlined"
            placeholder="Your Password"
            type="password"
            size="small"
          />
          <Button
            sx={{
              backgroundColor: "black",
              border: 1,
              color: "white",
              "&:hover": {
                border: 1,
                backgroundColor: "white",
                color: "black",
              },
            }}
            variant="contained"
          >
            Sign in
          </Button>

          <Link className="text-sm font-oxygen text-zinc-500" href={"#"}>
            Forgot Password?
          </Link>

          <Divider>or</Divider>

          {/* ✅ Nút login bằng Google */}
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
            sx={{
              backgroundColor: "black",
              color: "white",
              "&:hover": {
                border: 1,
                backgroundColor: "white",
                color: "black",
              },
            }}
            variant="contained"
            onClick={() => setIsSignUp(true)}
          >
            Sign up now
          </Button>
        </>
      ) : (
        <>
          <h1 className="text-lg">Sign up</h1>
          <TextField
            required
            id="new-email"
            label="Email"
            variant="outlined"
            placeholder="Your Email Address"
            type="email"
            size="small"
          />
          <TextField
            required
            id="new-password"
            label="Password"
            variant="outlined"
            placeholder="Your Password"
            type="password"
            size="small"
          />
          <TextField
            required
            id="confirm-password"
            label="Confirm Password"
            variant="outlined"
            placeholder="Confirm Password"
            type="password"
            size="small"
          />
          <Button
            sx={{
              backgroundColor: "black",
              color: "white",
              "&:hover": {
                border: 1,
                backgroundColor: "white",
                color: "black",
              },
            }}
            variant="contained"
          >
            Sign Up
          </Button>
          <p
            className="text-sm font-oxygen text-zinc-500 cursor-pointer"
            onClick={() => setIsSignUp(false)}
          >
            Already have an account? Log in
          </p>
        </>
      )}
    </div>
  );
};

export default Login;
