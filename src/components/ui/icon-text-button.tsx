"use client";

import React, { ReactNode } from "react";
import Button from "@mui/material/Button";

export type ButtonIconTextData = {
  trigger?: string | undefined;
  variant: "text" | "outlined" | "contained";
  btnColor:
    | "inherit"
    | "primary"
    | "secondary"
    | "success"
    | "error"
    | "info"
    | "warning";
  btnSize: "small" | "medium" | "large";
  icon?: ReactNode;
};

type ButtonProps = {
  button: ButtonIconTextData;
};

export default function IconTextButton({ button }: ButtonProps) {
  return (
    <Button
      variant={button.variant}
      color={button.btnColor}
      size={button.btnSize}
      startIcon={button.icon}
    >
      {button.trigger ?? null}
    </Button>
  );
}
