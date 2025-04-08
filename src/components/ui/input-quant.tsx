"use client";

// components/QuantityInput.tsx
import React, { useState } from "react";

type QuantityInputProps = {
  value: number;
  onChange: (newValue: number) => void;
};

const QuantInput: React.FC<QuantityInputProps> = ({ value, onChange }) => {
  const [quantity, setQuantity] = useState(value);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuantity = Number(e.target.value);
    setQuantity(newQuantity);
    onChange(newQuantity); // Gửi giá trị mới lên parent component
  };

  return (
    <input
      type="number"
      value={quantity}
      min={0}
      max={99}
      onChange={handleChange}
      style={{ width: "100%", textAlign: "center" }}
    />
  );
};

export default QuantInput;
