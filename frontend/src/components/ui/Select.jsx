import { forwardRef } from "react";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";

const Select = forwardRef(
  (
    {
      label,
      name,
      options = [],
      placeholder = "Select an option",
      error,
      required = false,
      disabled = false,
      className = "",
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

        {/* Select */}

        <div className="relative">
          <select
            ref={ref}
            id={name}
            name={name}
            disabled={disabled}
            defaultValue=""
            className={clsx(
              "w-full appearance-none rounded-xl border bg-[#1A2235] px-4 py-3 pr-10 text-white outline-none transition-all duration-300",
              error
                ? "border-red-500 focus:border-red-500"
                : "border-gray-700 focus:border-indigo-500",
              disabled && "cursor-not-allowed opacity-60",
              className,
            )}
            {...props}
          >
            <option
              value=""
              disabled
              className="bg-[#1A2235]"
            >
              {placeholder}
            </option>

            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-[#1A2235]"
              >
                {option.label}
              </option>
            ))}
          </select>

          {/* Dropdown Icon */}

          <ChevronDown
            size={18}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
        </div>

        {/* Error */}

        {error && (
          <p className="mt-2 text-sm text-red-500">
            {error}
          </p>
        )}
      </div>
    );
  },
);

Select.displayName = "Select";

export default Select;