import React, { InputHTMLAttributes, forwardRef } from "react";

export type InputVariant = "default" | "withLabel" | "withoutLabel";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  variant?: InputVariant;
  wrapperClassName?: string;
  inputClassName?: string;
  labelClassName?: string;
  inputRef?: React.Ref<HTMLInputElement>;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      variant = "default",
      // className,
      wrapperClassName,
      inputClassName,
      labelClassName,
      // id,
      inputRef,
      ...rest
    },
    ref
  ) => {
    const resolvedRef = inputRef || ref;
    const inputElement = (
      <input
        ref={resolvedRef}
        className={`w-full px-[20px] py-[13px] border rounded-md focus:outline-none focus:ring-2 ${
          error
            ? "border-red-500 focus:ring-red-500"
            : "border-[#DFE4EA] focus:ring-[#E49856]"
        } ${inputClassName || ""}`}
        {...rest}
      />
    );

    if (variant === "withoutLabel" || (variant === "default" && !label)) {
      return (
        <div className={`${wrapperClassName || ""} w-full`}>
          {inputElement}
          {(error || helperText) && (
            <p
              className={`mt-1 text-sm ${
                error ? "text-red-500" : "text-gray-500"
              }`}
            >
              {error || helperText}
            </p>
          )}
        </div>
      );
    }
    return (
      <div className={`w-full ${wrapperClassName || ""}`}>
        <label
          className={`block text-sm mb-1 ${labelClassName || ""}`}
          style={{ color: "#181818" }}
        >
          {label}
        </label>
        {inputElement}
        {(error || helperText) && (
          <p
            className={`mt-1 text-sm ${
              error ? "text-red-500" : "text-gray-500"
            }`}
          >
            {error || helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
