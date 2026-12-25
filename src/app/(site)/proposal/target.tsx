"use client";

import { useState } from "react";
import { orderTarget } from "@/content/proposal.mjs";

const example = { budget: "3000", fee: "2000", contribution: "125" };
const fields = [
  ["budget", "Ad spend for the month"],
  ["fee", "Monthly management fee"],
  ["contribution", "Amount left per order"],
] as const;
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 });

export function Target() {
  const [figures, setFigures] = useState(example);
  const target = orderTarget(figures);
  return (
    <div className="worksheet">
      <p className="small">Try your own figures in US dollars. They stay in this browser.</p>
      <div className="ledger">
        {fields.map(([key, label]) => (
          <label key={key}>{label}
            <span>$<input type="number" inputMode="decimal" min={key === "fee" ? 0 : 0.01} max="9999999.99"
              step="0.01" value={figures[key]}
              onChange={event => setFigures({ ...figures, [key]: event.target.value })} /></span>
          </label>
        ))}
      </div>
      <div role="status" aria-atomic="true" className="target">
        {target ? <>
          <strong>{target.orders.toLocaleString("en-US")} {target.orders === 1 ? "order" : "orders"}</strong>
          <p>to cover {usd.format(target.total)} in ads and fees this month. That’s {usd.format(target.total)} divided by {usd.format(Number(figures.contribution))}, rounded up to a whole order.</p>
          <p>With no orders, I’d pause at <b>{usd.format(target.pauseAt)}</b> in ad spend.</p>
        </> : <p>Enter a positive ad budget and amount per order. The fee can be zero. Use up to seven digits before the decimal point and two after it.</p>}
      </div>
      <div className="tools">
        <button type="button" onClick={() => setFigures(example)}>Reset example</button>
        <button type="button" onClick={() => window.print()}>Print proposal</button>
      </div>
    </div>
  );
}
