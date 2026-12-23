"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// in a list of pages or work: a click anywhere on a row opens it for editing,
// not just on its first column. Checkboxes, buttons and other links in the
// row keep doing their own thing.
export function RowClick() {
  const router = useRouter();
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `.collection-list .table tbody tr{cursor:pointer}.collection-list .table tbody tr:hover td{background:var(--theme-elevation-50)}`;
    document.head.appendChild(style);
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const row = target.closest(".collection-list .table tbody tr");
      if (!row || e.defaultPrevented || e.button !== 0) return;
      // leave anything interactive alone (checkbox, its cell, links, buttons)
      if (target.closest("a, button, input, label, select, textarea, [role='button'], .cell-_select, .checkbox-input")) return;
      if (window.getSelection()?.toString()) return; // selecting text
      const link = row.querySelector<HTMLAnchorElement>('a[href*="/admin/collections/"]');
      if (!link) return;
      if (e.metaKey || e.ctrlKey) window.open(link.href, "_blank");
      else router.push(link.getAttribute("href") || link.href);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      style.remove();
    };
  }, [router]);
  return null;
}
