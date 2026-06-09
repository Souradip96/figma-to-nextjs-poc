"use client";
import React, { useEffect, useRef, useState } from "react";
import { formatPrice } from "@/lib/format";

interface Suggestion {
  id: string;
  name: string;
  image: string;
  price: number;
  currency: string;
  category: string;
}

export default function SearchSection({
  categories,
}: {
  categories?: string[];
}) {
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState("All Categories");
  const [results, setResults] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [defaultsLoaded, setDefaultsLoaded] = useState(false);
  const [highlight, setHighlight] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runSearch = (q: string) => {
    setLoading(true);
    fetch(`/api/search?q=${encodeURIComponent(q)}&limit=10`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.results)) {
          setResults(data.results);
          if (!q) setDefaultsLoaded(true);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  // Preload the 10 default ("popular") suggestions on first focus.
  const handleFocus = () => {
    setOpen(true);
    if (!defaultsLoaded && !query) runSearch("");
  };

  // Debounced live search as the user types.
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!query) return;
    debounceRef.current = setTimeout(() => runSearch(query), 220);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  // Close on outside click.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const visible =
    scope === "All Categories"
      ? results
      : results.filter((r) => r.category === scope);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => Math.min(h + 1, visible.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    }
  };

  return (
    <section className="flex flex-wrap gap-10 px-9 py-4 w-full bg-green-600 rounded-xl max-md:px-5 max-md:max-w-full">
      <div className="flex relative flex-auto" ref={containerRef}>
        <div className="flex relative flex-wrap flex-auto bg-white rounded">
          <div className="flex items-center px-4 border-r border-zinc-200">
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className="py-4 text-sm font-medium text-black bg-transparent outline-none cursor-pointer max-w-[140px]"
              aria-label="Category"
            >
              <option>All Categories</option>
              {(categories ?? []).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-auto gap-3 items-center px-3 py-4">
            <input
              type="text"
              value={query}
              placeholder="Search anything..."
              onFocus={handleFocus}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpen(true);
                setHighlight(-1);
              }}
              onKeyDown={onKeyDown}
              className="flex-1 text-sm text-black bg-transparent border-none outline-none placeholder:text-neutral-400"
            />
            <button
              className="text-sm font-black leading-none text-center text-green-600"
              aria-label="Search"
            >
              🔍
            </button>
          </div>
        </div>

        {open && (
          <div className="absolute left-0 top-full z-50 mt-2 w-full bg-white rounded-xl border shadow-xl border-zinc-100 overflow-hidden max-h-[420px] overflow-y-auto">
            <div className="px-4 py-2 text-xs font-semibold tracking-wide uppercase border-b text-stone-400 border-zinc-100">
              {query
                ? `Results for “${query}”`
                : "Popular right now"}
              {loading ? " · searching…" : ""}
            </div>

            {visible.length === 0 && !loading ? (
              <div className="px-4 py-6 text-sm text-center text-stone-500">
                No matches found.
              </div>
            ) : null}

            {loading && visible.length === 0
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="flex gap-3 items-center px-4 py-2.5">
                    <div className="w-10 h-10 rounded bg-zinc-100 animate-pulse" />
                    <div className="flex-1 h-4 rounded bg-zinc-100 animate-pulse" />
                  </div>
                ))
              : visible.map((item, i) => (
                  <a
                    key={item.id}
                    href="#"
                    onMouseEnter={() => setHighlight(i)}
                    className={`flex gap-3 items-center px-4 py-2.5 transition-colors ${
                      highlight === i ? "bg-green-50" : "hover:bg-zinc-50"
                    }`}
                  >
                    <div className="overflow-hidden w-10 h-10 rounded shrink-0 bg-zinc-50">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="object-cover size-full"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-black truncate">{item.name}</p>
                      <p className="text-xs text-stone-400">{item.category}</p>
                    </div>
                    <span className="text-sm font-semibold text-green-600 shrink-0">
                      {formatPrice(item.currency, item.price)}
                    </span>
                  </a>
                ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap flex-auto gap-10 my-auto text-sm font-medium text-center text-white uppercase max-md:max-w-full">
        <span className="basis-auto">free shipping over $199</span>
        <span className="basis-auto">30 days money back</span>
        <span className="basis-auto">100% secure payment</span>
      </div>
    </section>
  );
}
