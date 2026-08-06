import { useState, forwardRef } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import clsx from "clsx";

const PasswordInput = forwardRef(
  (
    {
      label,
      name,
      placeholder = "Enter password",
      error,
      helperText,
      required = false,
      disabled = false,
      autoComplete = "current-password",
      className = "",
      ...props
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false);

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
          {/* Lock Icon */}

          <Lock
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />

          {/* Input */}

          <input
            ref={ref}
            id={name}
            name={name}
            type={showPassword ? "text" : "password"}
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
              "w-full rounded-[var(--radius-md)] border py-3 pl-12 pr-12 text-[var(--text-primary)] outline-none transition-all duration-300 placeholder:text-[var(--text-muted)]",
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

          {/* Show / Hide Password */}

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={disabled}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {showPassword ? (
              <EyeOff size={20} />
            ) : (
              <Eye size={20} />
            )}
          </button>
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

PasswordInput.displayName = "PasswordInput";

export default PasswordInput;