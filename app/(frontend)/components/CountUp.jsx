/** A figure such as "90%", "47+" or "6 years" that counts up from 0 as the page
 *  opens. The counting is a CSS counter (.cnt in globals.css), so it starts
 *  with the first paint instead of waiting for the page's scripts; the real
 *  figure is there as text for screen readers and search engines. */
export default function CountUp({ value, delay = 0 }) {
  const [, before, n, after] = value.match(/^(\D*)(\d+)(.*)$/);
  return (
    <strong>
      <b className="sr-only">{value}</b>
      <i className="cnt" style={{ "--to": n, "--wait": `${delay}ms` }} aria-hidden="true">
        {before}
        <i className="cnt-n" />
        {after}
      </i>
    </strong>
  );
}
