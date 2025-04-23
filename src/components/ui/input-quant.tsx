"use client";

import React, { useState, useEffect } from "react";

type QuantityInputProps = {
  value: number;
  onChange: (newValue: number) => void;
};

const QuantInput: React.FC<QuantityInputProps> = ({ value, onChange }) => {
  const [quantity, setQuantity] = useState<string>(String(value));

  useEffect(() => {
    setQuantity(String(value));
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    // Chỉ cho nhập số, không cho nhập chữ
    if (/^\d*$/.test(inputValue)) {
      setQuantity(inputValue);
      onChange(Number(inputValue || 0)); // Nếu empty thì trả 0
    }
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      value={quantity}
      onChange={handleChange}
      style={{ width: "100%", textAlign: "center" }}
      maxLength={2} // Tối đa 2 số (00 -> 99)
    />
  );
};

export default QuantInput;
