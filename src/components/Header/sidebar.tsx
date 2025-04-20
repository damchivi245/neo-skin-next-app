"use client";

import React, { MouseEvent, KeyboardEvent, ReactNode, useState } from "react";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { Divider } from "@mui/material";
import { XIcon } from "lucide-react";

export default function SwipeableTemporaryDrawer({
  title,
  trigger,
  children,
  anchor,
  badge,
}: {
  title: string;
  trigger: ReactNode;
  children: ReactNode;
  anchor?: "left" | "right" | "top" | "bottom";
  badge?: number;
}) {
  const [open, setOpen] = useState(false);

  const toggleDrawer =
    (open: boolean) => (event: KeyboardEvent | MouseEvent) => {
      if (
        event &&
        event.type === "keydown" &&
        ((event as KeyboardEvent).key === "Tab" ||
          (event as KeyboardEvent).key === "Shift")
      ) {
        return;
      }
      setOpen(open);
    };

  const handleClickInsideDrawer = (e: MouseEvent | KeyboardEvent) => {
    e.stopPropagation();
  };

  return (
    <div>
      <div onClick={toggleDrawer(true)} className="text-sm cursor-pointer">
        {trigger}
      </div>

      <SwipeableDrawer
        anchor={anchor}
        open={open}
        onClose={toggleDrawer(false)}
        onOpen={toggleDrawer(true)}
        transitionDuration={500}
        ModalProps={{
          keepMounted: false,
        }}
      >
        <div
          onClick={(e) => handleClickInsideDrawer(e as unknown as MouseEvent)}
          onKeyDown={(e) =>
            handleClickInsideDrawer(e as unknown as KeyboardEvent)
          }
          className="flex flex-col w-full gap-1"
        >
          <div className="flex items-center justify-between gap-2 p-2">
            <div className="flex items-center justify-center gap-1">
              <h1 className="text-lg font-medium uppercase">{title}</h1>
              <div>{badge ? <p>({badge})</p> : null}</div>
            </div>

            <XIcon onClick={toggleDrawer(false)} className="cursor-pointer" />
          </div>

          <Divider />
          {children}
        </div>
      </SwipeableDrawer>
    </div>
  );
}
