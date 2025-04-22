"use client";
import React, { ReactNode } from "react";
import { IconButton, styled } from "@mui/material";
import Badge, { badgeClasses } from "@mui/material/Badge";

const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -10px;
    right: -6px;
  }
`;

export type ButtonIconData = {
  btnColor?:
    | "inherit"
    | "primary"
    | "secondary"
    | "success"
    | "error"
    | "info"
    | "warning";
  btnSize: "small" | "medium" | "large";
  icon: ReactNode;
};

type ButtonProps = {
  button: ButtonIconData;
  color?:
    | "inherit"
    | "primary"
    | "secondary"
    | "success"
    | "error"
    | "info"
    | "warning";
  overlap?: string;
  badgeContent?: number;
};

export default function CustomIconButton({
  button,
  badgeContent,
}: ButtonProps) {
  return (
    <IconButton color={button.btnColor} size={button.btnSize}>
      {button.icon}
      {badgeContent ? (
        <CartBadge
          badgeContent={badgeContent}
          color="primary"
          overlap="circular"
        />
      ) : null}
    </IconButton>
  );
}
