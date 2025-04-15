import React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import { useMediaQuery, useTheme } from "@mui/material";

interface AlertDialogProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
}

export default function AlertDialog({ trigger, children }: AlertDialogProps) {
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <React.Fragment>
      <Button variant="outlined" onClick={handleClickOpen}>
        {trigger}
      </Button>
      <Dialog
        keepMounted
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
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
