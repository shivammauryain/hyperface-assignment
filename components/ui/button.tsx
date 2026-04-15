"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "danger";
type ButtonSize = "default" | "sm" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#0A0A0A] text-white hover:-translate-y-0.5 hover:bg-[#1A1A1A] hover:shadow-sm",
  secondary:
    "bg-white text-[#0A0A0A] border border-[#E8E8E6] hover:-translate-y-0.5 hover:bg-[#FAFAF9]",
  ghost: "bg-transparent text-[#0A0A0A] hover:bg-[#F4F4F3]",
  outline:
    "bg-white text-[#0A0A0A] border border-[#E8E8E6] hover:-translate-y-0.5 hover:bg-[#FAFAF9]",
  danger:
    "bg-[#991B1B] text-white hover:-translate-y-0.5 hover:bg-[#7F1D1D] hover:shadow-sm",
};

const sizeClasses: Record<ButtonSize, string> = {
  default: "h-11 px-5 text-sm",
  sm: "h-9 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60",
          variantClasses[variant],
          sizeClasses[size],
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
