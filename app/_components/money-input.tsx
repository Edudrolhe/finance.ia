"use client";

import * as React from "react";
import { Input } from "./ui/input";

interface MoneyInputProps {
  placeholder?: string;
  value?: number;
  onValueChange?: (value: { floatValue: number }) => void;
  onBlur?: () => void;
  disabled?: boolean;
  "aria-invalid"?: boolean;
}

function MoneyInput({
  placeholder,
  value,
  onValueChange,
  onBlur,
  disabled,
  "aria-invalid": ariaInvalid,
}: MoneyInputProps) {
  const formatValue = (v: number | undefined) => {
    if (v === undefined || v === null) return "";
    return v.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const [rawValue, setRawValue] = React.useState("");
  const [focused, setFocused] = React.useState(false);

  const displayValue = focused ? rawValue : formatValue(value);

  return (
    <Input
      placeholder={placeholder}
      value={focused ? rawValue.replace(/\./g, "") : displayValue}
      aria-invalid={ariaInvalid}
      onFocus={() => {
        setFocused(true);
        setRawValue(value ? String(value).replace(".", ",") : "");
      }}
      onBlur={() => {
        setFocused(false);
        onBlur?.();
      }}
      onChange={(e) => {
        const raw = e.target.value.replace(/[^\d,]/g, "");
        const floatValue = parseFloat(raw.replace(",", "."));
        if (!isNaN(floatValue)) {
          onValueChange?.({ floatValue });
        } else if (raw === "" || raw === "0") {
          onValueChange?.({ floatValue: 0 });
        }
        setRawValue(raw);
      }}
      disabled={disabled}
    />
  );
}

export { MoneyInput };
