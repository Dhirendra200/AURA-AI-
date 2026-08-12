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
            className="mb-2 block text-sm font-medium text-gray-700"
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
              "w-full appearance-none rounded-xl border bg-white px-4 py-3 pr-10 text-gray-900 outline-none transition-all duration-300",
              error
                ? "border-red-500 focus:border-red-500"
                : "border-[#EBE4D8] focus:border-[#556B42]",
              disabled && "cursor-not-allowed opacity-60 bg-gray-50",
              className,
            )}
            {...props}
          >
            <option
              value=""
              disabled
              className="text-gray-400"
            >
              {placeholder}
            </option>

            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="text-gray-900 bg-white"
              >
                {option.label}
              </option>
            ))}
          </select>

          {/* Dropdown Icon */}

          <ChevronDown
            size={18}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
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