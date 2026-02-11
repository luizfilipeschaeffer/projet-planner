import { SelectHTMLAttributes, forwardRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  children: ReactNode;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, children, ...props }, ref) => {
    return (
      <div className="space-y-1">
        {label && (
          <label className="text-xs font-medium text-zinc-500">
            {label}
          </label>
        )}
        <select
          className={cn(
            "flex h-8 w-full rounded-md border border-zinc-200 bg-zinc-50 px-3 py-1 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500",
            className
          )}
          ref={ref}
          {...props}
        >
          {children}
        </select>
        {error && <p className="text-xs text-rose-500">{error}</p>}
      </div>
    );
  }
);

Select.displayName = "Select";

export { Select };
