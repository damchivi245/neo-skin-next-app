"use client";

import { ShoppingCartIcon, UserIcon } from "lucide-react";
import SwipeableTemporaryDrawer from "./sidebar";
import { Button, Divider, TextField } from "@mui/material";
import CustomIconButton, { ButtonIconData } from "../ui/icon-button";
import Link from "next/link";
import { useState } from "react";
const userBtn: ButtonIconData = {
  btnColor: "inherit",
  btnSize: "small",
  icon: <UserIcon />,
};

const cartBtn: ButtonIconData = {
  btnColor: "inherit",
  btnSize: "small",
  icon: <ShoppingCartIcon />,
};

export default function Navbar() {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <>
      <nav className="bg-primary-foreground text-black shadow-md">
        <div className=" mx-8 flex items-center justify-between p-2">
          <div className="text-xl font-bold font-oxygen">NeoSkin</div>
          <div className="flex items-center justify-center gap-2">
            <SwipeableTemporaryDrawer
              title="My Account"
              trigger={<CustomIconButton button={userBtn} />}
              anchor="right"
            >
              <div className="flex flex-col gap-3 w-[500px]">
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
                        color: "white",
                        "&:hover": {
                          border: 1,
                          backgroundColor: "white",
                          color: "black",
                        },
                      }}
                      variant="contained"
                    >
                      Log in
                    </Button>
                    <Link
                      className="text-sm font-oxygen text-zinc-500"
                      href={"#"}
                    >
                      Forgot Password?
                    </Link>
                    <Divider />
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
                      id="new-password"
                      label="Confirm Password"
                      variant="outlined"
                      placeholder="Your Password"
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
            </SwipeableTemporaryDrawer>

            <SwipeableTemporaryDrawer
              title="My Shopping Cart"
              trigger={<CustomIconButton button={cartBtn} badgeContent={2} />}
              anchor="right"
              badge={2}
            >
              <div className="w-[500px]">
                <p className="text-sm font-oxygen">
                  Your shopping cart is empty.{" "}
                </p>
              </div>
            </SwipeableTemporaryDrawer>
          </div>
        </div>
      </nav>
    </>
  );
}
