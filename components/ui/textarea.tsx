import { cn } from "@/lib/utils";
import * as React from "react";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  labelClass?: string;
  isRequired?: boolean;
  id?: string;
  name?: string;
  value?: string;
  handleBlur?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  touched?: boolean;
  showErrorMessage?: boolean;
  error?: any;
  containerClass?: string;
  helperText?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      labelClass,
      id,
      name,
      isRequired,
      onChange,
      error,
      value,
      touched,
      handleBlur,
      containerClass,
      helperText,
      showErrorMessage = true,
      ...props
    },
    ref
  ) => {
    return (
      <div className={cn("mt-1", containerClass)}>
        {label && (
          <label
            htmlFor={label}
            className={cn(
              "block relative text-xs text-primary-textDull font-normal pb-2",
              labelClass
            )}
          >
            {label}
            {isRequired && (
              <span className="inline-block text-red-400 text-lg pl-1 absolute bottom-1">
                *
              </span>
            )}
          </label>
        )}
        <textarea
          onBlur={handleBlur}
          onChange={onChange}
          id={id}
          name={name}
          value={value}
          autoComplete="off"
          ref={ref}
          className={cn(
            "flex w-full min-h-[120px] rounded-sm border px-3 py-2 text-sm transition-colors focus-visible:ring-primary placeholder:font-light placeholder:text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50 bg-transparent",
            className,
            error &&
              "border-red-500 focus-visible:ring-transparent focus-visible:ring-0"
          )}
          {...props}
        />
        <span className={cn("text-xs hidden", helperText && "block mt-1")}>
          {helperText && helperText}
        </span>
        {showErrorMessage && (
          <span className={cn("text-xs text-red-500 hidden", error && "block")}>
            {error && error}
          </span>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
