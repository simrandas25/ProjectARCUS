import { cn } from "../../lib/utils";
import React from "react";
import type { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "success" | "warning";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        {
          "border-transparent bg-purple-600 text-white hover:bg-purple-700": variant === "default",
          "border-transparent bg-gray-200 text-gray-800 hover:bg-gray-300": variant === "secondary",
          "border-transparent bg-red-600 text-white hover:bg-red-700": variant === "destructive",
          "border-transparent bg-green-600 text-white hover:bg-green-700": variant === "success",
          "border-transparent bg-yellow-600 text-white hover:bg-yellow-700": variant === "warning",
        },
        className
      )}
      {...props}
    />
  );
}
