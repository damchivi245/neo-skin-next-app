import React, { useEffect, useState } from "react";
import { TextField } from "@mui/material";

interface ContactInputProps {
  value: string;
  onDebounceChange: (value: string) => void;
}

const STORAGE_KEY = "checkout-contact";

const ContactInput = React.memo(
  ({ value, onDebounceChange }: ContactInputProps) => {
    const [internalValue, setInternalValue] = useState(() => {
      if (typeof window !== "undefined") {
        return sessionStorage.getItem(STORAGE_KEY) || value;
      }
      return value;
    });

    useEffect(() => {
      setInternalValue(value);
    }, [value]);

    useEffect(() => {
      const handler = setTimeout(() => {
        onDebounceChange(internalValue);
        if (typeof window !== "undefined") {
          sessionStorage.setItem(STORAGE_KEY, internalValue);
        }
      }, 300);

      return () => {
        clearTimeout(handler);
      };
    }, [internalValue, onDebounceChange]);

    return (
      <>
        <h4 className="text-2xl font-bold">Your contact</h4>
        <TextField
          value={internalValue}
          onChange={(e) => setInternalValue(e.target.value)}
          fullWidth
          size="small"
          label="Your Email or Phone number"
        />
      </>
    );
  }
);

ContactInput.displayName = "ContactInput";

export default ContactInput;
