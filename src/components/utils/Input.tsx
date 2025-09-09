import { forwardRef, type ComponentPropsWithoutRef } from "react";

type InputProps = {
  label?: string;
  className?: string;
} & ComponentPropsWithoutRef<"input">;

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, ...props }, ref) => {
    return (
      <div>
        {label && (
          <label className="block mb-1 text-sm font-medium text-gray-900 dark:text-white">
            {label}
          </label>
        )}
        <input
          {...props}
          ref={ref}
          className={`outline-none rounded p-2 w-full transition-all duration-200 mb-2 border-2 focus:border-sky-400 border-slate-600 dark:border-slate-600 dark:focus:border-sky-500 dark:bg-slate-800 bg-sky-50 dark:focus:bg-slate-900`}
        />
      </div>
    );
  }
);

export default Input;
