"use client";

import { useState } from "react";
import { breakEven } from "@/content/break-even.mjs";

const money = (value: number) =>
  (value < 0 ? "−$" : "$") + Math.abs(value).toFixed(2);

const inputs = [
  ["order", "Average order ($)"],
  ["margin", "Margin before ads (%)"],
  ["returns", "Orders returned (%)"],
  ["handling", "Cost of one return ($)"],
  ["cpa", "Ad cost per purchase ($)"],
] as const;

export function BreakEven() {
  const [values, setValues] = useState({ order: "150", margin: "55", returns: "20", handling: "8", cpa: "37" });
  const numbers = Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, Math.max(0, Number(value) || 0)]),
  ) as Record<keyof typeof values, number>;
  const { kept, roas, reported, profit } = breakEven(numbers);

  return (
    <section className="calc" aria-labelledby="calculator">
      <h3 id="calculator">Break-even ROAS calculator</h3>
      <div className="inputs">
        {inputs.map(([key, label]) => (
          <label key={key}>{label}
            <input type="number" min="0" step="any" inputMode="decimal" value={values[key]}
              onChange={(event) => setValues((current) => ({ ...current, [key]: event.target.value }))} />
          </label>
        ))}
      </div>
      <dl aria-live="polite">
        <div><dt>Most you can pay per purchase</dt><dd className={kept <= 0 ? "loss" : undefined}>{money(kept)}</dd></div>
        <div><dt>Break-even ROAS</dt><dd>{roas === null ? "None" : roas.toFixed(2)}</dd></div>
        <div><dt>Left per order at {reported === null ? "no" : reported.toFixed(2)} ROAS</dt><dd className={profit < 0 ? "loss" : undefined}>{money(profit)}</dd></div>
      </dl>
      <p>Margin before ads is what’s left of an order after the product, shipping and payment fees. A returned order is counted as a full refund of an item you can sell again. The numbers you type aren’t sent anywhere.</p>
    </section>
  );
}
