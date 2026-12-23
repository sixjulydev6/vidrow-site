// in a section whose content lives in its animation (code), not in fields
export function FixedSectionNote() {
  return (
    <p style={{ margin: "0 0 1rem", padding: "0.75rem 1rem", borderRadius: 6, background: "var(--theme-elevation-50)", color: "var(--theme-elevation-700)" }}>
      This section is an animation built in code, so it has nothing to fill in here. You can still move it, duplicate it or remove it.
    </p>
  );
}
