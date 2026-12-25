"use client";

import { useState } from "react";
import sizes from "../data/pegasus-43.json";

const ordered = [...sizes].sort((a, b) => a.display_order - b.display_order);
const product = ordered[0];

export default function Page() {
  const [selected, setSelected] = useState(null);

  return (
    <main className="mx-auto w-full max-w-[375px] overflow-x-hidden bg-white text-zinc-950">
      {/* 1. Photo — fixed-size box so sizes never jump while it loads */}
      <section aria-label="Product photo" className="h-[320px] w-full shrink-0 overflow-hidden bg-zinc-950">
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950 text-white">
          <div className="text-7xl" aria-hidden="true">👟</div>
          <p className="mt-4 text-sm font-medium tracking-wide text-zinc-300">
            {product.product_name}
          </p>
          <p className="text-xs text-zinc-500">{product.style_code}</p>
        </div>
      </section>

      {/* 2. Name and price */}
      <section className="px-4 pt-5">
        <h1 className="text-2xl font-bold leading-tight">{product.product_name}</h1>
        <p className="mt-1 text-sm text-zinc-600">{product.colorway}</p>
        <p className="mt-2 text-xl font-semibold">${product.price.toFixed(0)}</p>
      </section>

      {/* 3. Size buttons */}
      <section className="px-4 pt-6" aria-label="Select a size">
        <div className="flex items-baseline justify-between">
          <h2 className="text-base font-semibold">Select Size</h2>
          {selected && <p className="text-xs text-zinc-600">{selected.size_label} · EU {selected.size_eu}</p>}
        </div>

        <div className="mt-3 grid grid-cols-6 gap-2">
          {ordered.map((item) => {
            const soldOut = item.stock_status === "sold_out" || !item.in_stock;
            const lowStock = item.stock_status === "low_stock";
            const isSelected = selected?.sku === item.sku;
            return (
              <button
                key={item.sku}
                type="button"
                disabled={soldOut}
                aria-disabled={soldOut}
                aria-pressed={isSelected}
                aria-label={`${item.size_label}${soldOut ? ", sold out" : lowStock ? ", only a few left" : ""}`}
                onClick={() => setSelected(item)}
                className={[
                  "flex h-11 w-11 flex-col items-center justify-center rounded-lg border px-0.5 text-center",
                  soldOut
                    ? "cursor-not-allowed border-zinc-200 bg-zinc-100 text-zinc-400 line-through"
                    : isSelected
                      ? "border-zinc-950 bg-zinc-950 text-white"
                      : "border-zinc-300 bg-white text-zinc-950 active:bg-zinc-100",
                ].join(" ")}
              >
                <span className="text-[10px] font-medium leading-[1.1]">{item.size_label}</span>
                {lowStock && (
                  <span className={`mt-0.5 text-[6.5px] font-semibold leading-none ${isSelected ? "text-amber-300" : "text-amber-600"}`}>
                    Only a few left
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={!selected}
          className="mt-6 h-12 w-full rounded-full bg-zinc-950 text-base font-semibold text-white disabled:cursor-not-allowed disabled:bg-zinc-300"
        >
          {selected ? `Add to Bag — ${selected.size_label}` : "Select a Size"}
        </button>
      </section>

      {/* 4. Tech copy */}
      <section className="px-4 pt-8" aria-label="Technology">
        <h2 className="text-base font-semibold">Built for everyday miles</h2>
        <p className="mt-2 text-sm leading-6 text-zinc-700">
          Responsive cushioning, a breathable engineered upper and durable
          road-ready traction — made to keep daily training comfortable from
          the first kilometre to the last.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-700">
          <li>Style code: {product.style_code}</li>
          <li>Launch date: {product.launch_date}</li>
          <li>Sizes shown in US men&apos;s / women&apos;s with EU equivalents</li>
        </ul>
      </section>

      {/* 5. Reviews */}
      <section className="px-4 pb-10 pt-8" aria-label="Reviews">
        <h2 className="text-base font-semibold">Reviews</h2>
        <div className="mt-3 space-y-4">
          <article className="border-t border-zinc-200 pt-3">
            <p className="text-sm font-medium">★★★★★ Comfortable daily trainer</p>
            <p className="mt-1 text-sm leading-6 text-zinc-700">
              Soft underfoot without feeling unstable. True to size for me.
            </p>
          </article>
          <article className="border-t border-zinc-200 pt-3">
            <p className="text-sm font-medium">★★★★☆ Great for easy runs</p>
            <p className="mt-1 text-sm leading-6 text-zinc-700">
              Breathable upper and plenty of grip on wet roads.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
