import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import { useMediaQuery, useTheme } from "@mui/material";

interface AlertDialogProps {
  isOpen: boolean;

  children: React.ReactNode;
}

export default function AlertDialog({ children, isOpen }: AlertDialogProps) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <React.Fragment>
      <Dialog
        keepMounted
        fullScreen={fullScreen}
        open={isOpen}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        maxWidth="lg"
        fullWidth={true}
      >
        <DialogContent>{children}</DialogContent>
      </Dialog>
    </React.Fragment>
  );
}
