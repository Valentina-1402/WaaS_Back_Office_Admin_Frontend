"use client";

import { useState } from "react";
import { Check } from "lucide-react";

// Types for the reusable component
export interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

export interface RadioGroupProps {
  title?: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  name?: string;
  className?: string;
  disabled?: boolean;
  required?: boolean;
}

// Reusable RadioGroup component
export function RadioGroup({
  title,
  options,
  value,
  defaultValue,
  onChange,
  name = "radio-group",
  className = "",
  disabled = false,
  required = false,
}: RadioGroupProps) {
  const [internalValue, setInternalValue] = useState(
    defaultValue || options[0]?.value || ""
  );

  const currentValue = value !== undefined ? value : internalValue;

  const handleChange = (newValue: string) => {
    if (disabled) return;

    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  return (
    <div className={`w-full ${className}`}>
      {title && (
        <h3 className="text-lg font-medium text-gray-700 mb-4">{title}</h3>
      )}

      <div className="space-y-3">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex items-center ${
              disabled ? "cursor-not-allowed" : "cursor-pointer"
            }`}
          >
            <div
              className={`ml-3 flex gap-x-4 px-4 py-3 rounded-[15px] border transition-colors min-w-80 ${
                currentValue === option.value
                  ? "border-green-200 bg-green-50"
                  : disabled
                  ? "border-gray-200 bg-gray-50 text-gray-400"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="relative">
                <input
                  type="radio"
                  name={name}
                  value={option.value}
                  checked={currentValue === option.value}
                  onChange={(e) => handleChange(e.target.value)}
                  className="sr-only"
                  disabled={disabled}
                  required={required}
                />
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                    currentValue === option.value
                      ? "bg-green-500 border-green-500"
                      : disabled
                      ? "border-gray-200 bg-gray-100"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  {currentValue === option.value && (
                    <Check className="w-3 h-3 text-white" />
                  )}
                </div>
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-sm font-medium ${
                    disabled ? "text-gray-400" : "text-gray-700"
                  }`}
                >
                  {option.label}
                </span>
                {option.description && (
                  <span
                    className={`text-xs mt-1 ${
                      disabled ? "text-gray-300" : "text-gray-500"
                    }`}
                  >
                    {option.description}
                  </span>
                )}
              </div>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}
