"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { COUNTRIES, type Country, DEFAULT_COUNTRY } from "@/lib/countries";
import { cn } from "@/lib/utils";

type CountrySelectProps = {
  value: Country;
  onChange: (country: Country) => void;
  error?: string;
};

export function CountrySelect({ value, onChange, error }: CountrySelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dial.includes(q) ||
        c.code.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="space-y-2">
      <label className="text-xs font-medium uppercase tracking-wider text-white/50">
        Country Code
      </label>
      <div ref={containerRef} className="relative">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className={cn(
            "flex h-12 w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white backdrop-blur-sm transition-all duration-300 hover:border-white/20 focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20",
            error && "border-red-500/50"
          )}
        >
          <span>
            {value.flag} {value.dial}
          </span>
          <span className="text-xs text-white/40">▼</span>
        </button>
        {open && (
          <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-white/10 bg-zinc-950/98 shadow-2xl backdrop-blur-xl">
            <div className="relative border-b border-white/10 p-2">
              <Search className="absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search country..."
                className="w-full rounded-lg border border-white/10 bg-white/5 py-2 pl-9 pr-3 text-sm text-white placeholder:text-white/30 focus:border-blue-500/50 focus:outline-none"
              />
            </div>
            <ul className="max-h-48 overflow-y-auto p-1" data-lenis-prevent>
              {filtered.map((country) => (
                <li key={country.code}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(country);
                      setOpen(false);
                      setSearch("");
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-white/80 transition-colors hover:bg-blue-500/20 hover:text-white"
                  >
                    <span>{country.flag}</span>
                    <span className="flex-1">{country.name}</span>
                    <span className="text-white/40">{country.dial}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

export { DEFAULT_COUNTRY };
