import { forwardRef } from "react";
import clsx from "clsx";

const Input = forwardRef(
  (
    {
      label,
      name,
      type = "text",
      placeholder = "",
      error,
      helperText,
      required = false,
      disabled = false,
      leftIcon,
      rightIcon,
      className = "",
      autoComplete = "off",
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
            className="mb-2 block text-sm font-medium text-[var(--text-secondary)]"
          >
            {label}

            {required && (
              <span className="ml-1 text-[var(--error)]">*</span>
            )}
          </label>
        )}

        {/* Input Wrapper */}

        <div className="relative">

          {/* Left Icon */}

          {leftIcon && (
            <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
              {leftIcon}
            </div>
          )}

          {/* Input */}

          <input
            ref={ref}
            id={name}
            name={name}
            type={type}
            placeholder={placeholder}
            autoComplete={autoComplete}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={
              error
                ? `${name}-error`
                : helperText
                ? `${name}-helper`
                : undefined
            }
            className={clsx(
              "w-full rounded-[var(--radius-md)] border py-3 text-[var(--text-primary)] outline-none transition-all duration-300 placeholder:text-[var(--text-muted)]",
              leftIcon ? "pl-12" : "pl-4",
              rightIcon ? "pr-12" : "pr-4",
              error
                ? "border-red-500 focus:border-red-500"
                : "border-[var(--border)] focus:border-[var(--primary)]",
              disabled && "cursor-not-allowed opacity-60",
              className,
            )}
            style={{
              background: "var(--surface-light)",
            }}
            {...props}
          />

          {/* Right Icon */}

          {rightIcon && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
              {rightIcon}
            </div>
          )}

        </div>

        {/* Helper Text */}

        {!error && helperText && (
          <p
            id={`${name}-helper`}
            className="mt-2 text-sm text-[var(--text-muted)]"
          >
            {helperText}
          </p>
        )}

        {/* Error */}

        {error && (
          <p
            id={`${name}-error`}
            className="mt-2 text-sm font-medium text-[var(--error)]"
          >
            {error}
          </p>
        )}

      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;