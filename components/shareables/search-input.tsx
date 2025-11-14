/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, ChangeEvent } from "react";
import { Input } from "../ui/input";
import { SearchIcon } from "lucide-react";
import useQueryParams from "@/hooks/useQueryParams";
import { cn } from "@/lib/utils";

interface SearchInputProps {
  onChangeValue?: (value: string) => void;
  debounceDelay?: number;
  placeholder?: string;
  className?: string;
}

const SearchInput = ({
  onChangeValue,
  debounceDelay = 500,
  placeholder = "Search",
  className,
}: SearchInputProps) => {
  const [value, setValue] = useState<string | undefined>("");
  const { addQueryParam, removeQueryParam, getQueryParam } = useQueryParams();

  // Debounce effect

  useEffect(() => {
    const handler = setTimeout(() => {
      const currentSearch = getQueryParam("search") || "";

      if (value && value !== currentSearch) {
        addQueryParam("search", value);
      } else if (!value && currentSearch) {
        removeQueryParam("search");
      }
      // Don't do anything if value === currentSearch
    }, debounceDelay);

    return () => clearTimeout(handler);
  }, [value, debounceDelay]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    if (onChangeValue) {
      onChangeValue(newValue);
    }
  };

  return (
    <div className="relative">
      <input
        className={cn(
          "flex h-9 w-full rounded-sm border px-3 py-1 text-sm transition-colors focus-visible:ring-primary placeholder:font-light placeholder:text-sm placeholder:text-#6E7C87 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50 placeholder:text-#6E7C87 bg-transparent",
          className
        )}
        placeholder={placeholder}
        onChange={handleChange}
        value={value}
      />
      <SearchIcon className="absolute right-[22px] top-1/2 transform -translate-y-1/2 w-5 h-5" />
    </div>
  );
};

export default SearchInput;
