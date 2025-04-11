"use client";

import { Alert, Snackbar } from "@mui/material";
import React from "react";

type ToastAlertProps = {
  open: boolean;
  message: string;
  severity?: "success" | "error" | "info" | "warning";
  onClose: () => void;
  duration?: number;
};

const ToastAlert: React.FC<ToastAlertProps> = ({
  open,
  message,
  severity = "error",
  onClose,
  duration = 5000,
}) => {
  return (
    <Snackbar
      open={open}
      autoHideDuration={duration}
      onClose={onClose}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
    >
      <Alert onClose={onClose} severity={severity} variant="filled">
        {message}
      </Alert>
    </Snackbar>
  );
};

export default ToastAlert;
