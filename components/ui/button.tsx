"use client";

import React from "react";

export function Button({
  children,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={
        "px-4 py-2 rounded-lg bg-white text-black font-medium hover:bg-gray-200 transition " +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}