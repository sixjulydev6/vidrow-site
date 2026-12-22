"use client";

import useReveal from "../hooks/useReveal";

/** A figure such as "90%", "47+" or "6 years" that counts up from 0 the first
 *  time it is on screen. The counting is a CSS counter (.cnt in globals.css),
 *  so nothing re-renders; the real figure is there as text for screen readers
 *  and search engines. */
export default function CountUp({ value, delay = 0 }) {
  const [ref, seen] = useReveal(false, false, "0px", 0.6);
  const [, before, n, after] = value.match(/^(\D*)(\d+)(.*)$/);
  return (
    <strong ref={ref}>
      <b className="sr-only">{value}</b>
      <i className={`cnt${seen ? " in" : ""}`} style={{ "--to": n, "--wait": `${delay}ms` }} aria-hidden="true">
        {before}
        <i className="cnt-n" />
        {after}
      </i>
    </strong>
  );
}
