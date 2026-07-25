"use client";

import { useState } from "react";
import Link from "next/link";
import { StatusBadge } from "@/components/admin/status-badge";
import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";

type Performance = {
  id: string;
  group_name: string;
  performance_title: string | null;
  email: string;
  performance_type: string | null;
  status: string;
  created_at: string;
};

type SortKey =
  | "group_name"
  | "performance_title"
  | "email"
  | "performance_type"
  | "status"
  | "created_at";
type SortDir = "asc" | "desc";

function sortPerformances(
  rows: Performance[],
  key: SortKey,
  dir: SortDir
): Performance[] {
  return [...rows].sort((a, b) => {
    let cmp = 0;
    if (key === "created_at") {
      cmp = new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
    } else {
      const av = (a[key] ?? "").toLowerCase();
      const bv = (b[key] ?? "").toLowerCase();
      cmp = av < bv ? -1 : av > bv ? 1 : 0;
    }
    return dir === "asc" ? cmp : -cmp;
  });
}

const SORTABLE_COLUMNS: { key: SortKey; label: string }[] = [
  { key: "group_name", label: "Group" },
  { key: "performance_title", label: "Title" },
  { key: "email", label: "Email" },
  { key: "performance_type", label: "Classification" },
  { key: "status", label: "Status" },
  { key: "created_at", label: "Submitted Date" },
];

export function PerformanceTable({ rows }: { rows: Performance[] }) {
  const [sortKey, setSortKey] = useState<SortKey>("created_at");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  const sorted = sortPerformances(rows, sortKey, sortDir);

  // Stable row numbers based on submission order, independent of the sort.
  const numberById = new Map(
    sortPerformances(rows, "created_at", "asc").map((p, i) => [p.id, i + 1])
  );

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col)
      return <ArrowUpDown className="ml-1 inline h-3 w-3 opacity-40" />;
    return sortDir === "asc" ? (
      <ArrowUp className="ml-1 inline h-3 w-3" />
    ) : (
      <ArrowDown className="ml-1 inline h-3 w-3" />
    );
  }

  return (
    <>
      {/* Mobile card layout */}
      <div className="mt-6 space-y-4 md:hidden">
        {sorted.map((p) => (
          <Link
            key={p.id}
            href={`/admin/performances/${p.id}`}
            className="glass card-hover block rounded-2xl p-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-brand-ink">{p.group_name}</h2>
              <StatusBadge status={p.status} />
            </div>
            {p.performance_title && (
              <p className="mt-1 text-sm text-brand-ink">
                {p.performance_title}
              </p>
            )}
            <p className="mt-1 text-sm text-muted-foreground">{p.email}</p>
            <div className="mt-2 text-xs text-muted-foreground">
              <span>{p.performance_type}</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Submitted {new Date(p.created_at).toLocaleDateString()}
            </p>
          </Link>
        ))}
        {sorted.length === 0 && (
          <div className="glass rounded-2xl p-8 text-center text-muted-foreground">
            No performance applications yet.
          </div>
        )}
      </div>

      {/* Desktop table layout */}
      <div className="mt-6 hidden overflow-x-auto rounded-2xl glass md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/20 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3">No#</th>
              {SORTABLE_COLUMNS.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3 cursor-pointer select-none transition-colors hover:text-brand-ink"
                  onClick={() => handleSort(col.key)}
                >
                  {col.label}
                  <SortIcon col={col.key} />
                </th>
              ))}
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {sorted.map((p) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="px-4 py-3 text-muted-foreground">
                  {numberById.get(p.id)}
                </td>
                <td className="px-4 py-3 font-medium">{p.group_name}</td>
                <td className="px-4 py-3">{p.performance_title}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.email}</td>
                <td className="px-4 py-3">{p.performance_type}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={p.status} />
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(p.created_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/performances/${p.id}`}
                    className="text-brand-red hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
            {sorted.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-8 text-center text-muted-foreground"
                >
                  No performance applications yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
