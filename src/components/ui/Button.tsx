import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost" | "icon";
  size?: "default" | "sm" | "icon";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-md text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/10 focus-visible:border-indigo-500 disabled:pointer-events-none disabled:opacity-50";

    const variants = {
      default: "bg-zinc-900 hover:bg-zinc-800 text-white shadow-sm",
      secondary: "bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-600 hover:text-zinc-900 shadow-sm",
      outline: "border border-zinc-200 bg-transparent hover:bg-zinc-50 text-zinc-600",
      ghost: "hover:bg-zinc-100 text-zinc-600 hover:text-zinc-900",
      icon: "p-1.5 text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 rounded-md",
    };

    const sizes = {
      default: "px-3 py-1.5",
      sm: "px-2 py-1",
      icon: "h-8 w-8",
    };

    return (
      <button
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
