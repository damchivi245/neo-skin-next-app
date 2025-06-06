/* eslint-disable @typescript-eslint/no-empty-object-type */
import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import { useMediaQuery, useTheme } from "@mui/material";
import { XIcon } from "lucide-react";

interface AlertDialogProps {
  isOpen: boolean;
  onClose?: (event: {}, reason: "backdropClick" | "escapeKeyDown") => void;
  children: React.ReactNode;
}

export default function AlertDialog({
  children,
  isOpen,
  onClose,
}: AlertDialogProps) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <React.Fragment>
      <Dialog
        keepMounted
        fullScreen={fullScreen}
        open={isOpen}
        onClose={onClose || (() => {})}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        maxWidth="lg"
        fullWidth={true}
        disableEnforceFocus
      >
        <DialogContent>
          {onClose && (
            <button
              onClick={() => onClose?.({}, "backdropClick")}
              className="absolute top-0 right-0 p-2 cursor-pointer close-button size-fit"
            >
              <XIcon />
            </button>
          )}
          {children}
        </DialogContent>
      </Dialog>
    </React.Fragment>
  );
}
