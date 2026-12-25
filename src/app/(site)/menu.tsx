"use client";

import { useRef, useState, type ReactNode } from "react";

export function Menu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <div className="menu" onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        trigger.current?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <button className="hamburger" type="button" aria-controls="navigation" aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"} ref={trigger} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <nav aria-label="Main" id="navigation" onClick={event => {
        if (event.target instanceof HTMLAnchorElement) setOpen(false);
      }}>{children}</nav>
    </div>
  );
}
