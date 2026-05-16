"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type FloatingInputProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  helperText?: string;
  type?: string;
  placeholder?: string;
};

export function FloatingInput({
  id,
  label,
  value,
  onChange,
  error,
  helperText,
  type = "text",
  placeholder,
}: FloatingInputProps) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <div className="space-y-1.5">
      <div className="relative">
        <input
          id={id}
          type={type}
          value={value}
          placeholder={active ? placeholder : ""}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={cn(
            "peer h-14 w-full rounded-xl border bg-white/5 px-4 pt-5 pb-2 text-sm text-white backdrop-blur-sm transition-all duration-300 placeholder:text-transparent focus:outline-none",
            error
              ? "border-red-500/50 focus:border-red-500/70 focus:ring-2 focus:ring-red-500/20"
              : "border-white/10 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20"
          )}
        />
        <label
          htmlFor={id}
          className={cn(
            "pointer-events-none absolute left-4 transition-all duration-300",
            active
              ? "top-2 text-[10px] uppercase tracking-wider text-blue-400"
              : "top-1/2 -translate-y-1/2 text-sm text-white/40"
          )}
        >
          {label}
        </label>
        <MotionFieldGlow active={focused && !error} />
      </div>
      {helperText && !error && (
        <p className="text-xs text-white/40">{helperText}</p>
      )}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

function MotionFieldGlow({ active }: { active: boolean }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-500",
        active ? "opacity-100" : "opacity-0"
      )}
      style={{
        boxShadow: active ? "0 0 30px rgba(59, 130, 246, 0.15)" : "none",
      }}
    />
  );
}
