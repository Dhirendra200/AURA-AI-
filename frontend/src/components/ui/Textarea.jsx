import { forwardRef } from "react";
import clsx from "clsx";

const Textarea = forwardRef(
  (
    {
      label,
      name,
      placeholder = "",
      rows = 5,
      error,
      required = false,
      disabled = false,
      className = "",
      helperText,
      maxLength,
      ...props
    },
    ref,
  ) => {
    return (
      <div className="w-full">

        {/* Label */}

        {label && (
          <label
            htmlFor={name}
            className="mb-2 block text-sm font-medium text-gray-200"
          >
            {label}

            {required && (
              <span className="ml-1 text-red-500">*</span>
            )}
          </label>
        )}

        {/* Textarea */}

        <textarea
          ref={ref}
          id={name}
          name={name}
          rows={rows}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={maxLength}
          className={clsx(
            "w-full resize-none rounded-xl border bg-[#1A2235] px-4 py-3 text-white outline-none transition-all duration-300",
            error
              ? "border-red-500 focus:border-red-500"
              : "border-gray-700 focus:border-indigo-500",
            disabled && "cursor-not-allowed opacity-60",
            className,
          )}
          {...props}
        />

        {/* Footer */}

        <div className="mt-2 flex items-center justify-between">

          {error ? (
            <p className="text-sm text-red-500">
              {error}
            </p>
          ) : (
            <p className="text-sm text-gray-500">
              {helperText}
            </p>
          )}

          {maxLength && (
            <span className="text-xs text-gray-500">
              Max {maxLength} characters
            </span>
          )}

        </div>

      </div>
    );
  },
);

Textarea.displayName = "Textarea";

export default Textarea;