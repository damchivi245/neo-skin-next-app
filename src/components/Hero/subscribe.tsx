"use client";

import { Button, TextField } from "@mui/material";
import React from "react";

const Subscribe = () => {
  return (
    <div className="bg-slate-200 size-full">
      <div className="py-8 px-4 md:py-14 md:px-54 text-center space-y-4">
        <h3 className="text-base md:text-3xl">WANT FIRST DIBS?</h3>
        <p className="font-oxygen ">
          Join our email list and be the first to know about new products or
          deals.
        </p>
        <div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const formData = new FormData(event.currentTarget);
              const formJson = Object.fromEntries(formData.entries());
              alert(JSON.stringify(formJson));
            }}
          >
            <div className="flex gap-2 items-center justify-center">
              <TextField size="small" fullWidth label="Email" id="email" />
              <Button size="large" variant="contained" type="submit">
                Submit
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Subscribe;
