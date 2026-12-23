// while previewing drafts: a small badge saying so, with a way out
export default function PreviewBadge({ path }) {
  return (
    <a
      href={`/cms-preview?exit=1&path=${encodeURIComponent(path)}`}
      style={{
        position: "fixed",
        left: 16,
        bottom: 16,
        zIndex: 2147483000,
        padding: "8px 14px",
        borderRadius: 999,
        background: "#0B0B0D",
        color: "#F5FA5E",
        font: "500 13px/1.2 system-ui, sans-serif",
        textDecoration: "none",
        boxShadow: "0 6px 24px rgba(0,0,0,.25)",
      }}
    >
      Draft preview · exit
    </a>
  );
}
