"use client";

import { useState } from "react";
import Link from "next/link";
import { StatusBadge } from "@/components/admin/status-badge";
import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";

type Vendor = {
  id: string;
  business_name: string;
  booth_type: string;
  booth_code: string;
  total_balance: string | null;
  paid: string | null;
  status: string;
  created_at: string;
};

type SortKey = "business_name" | "booth_type" | "total_balance" | "paid" | "created_at";
type SortDir = "asc" | "desc";

function parseBalance(val: string | null): number {
  if (!val) return 0;
  return Number(val.replace(/[^0-9.]/g, "")) || 0;
}

function sortVendors(vendors: Vendor[], key: SortKey, dir: SortDir): Vendor[] {
  return [...vendors].sort((a, b) => {
    let cmp = 0;
    if (key === "total_balance") {
      cmp = parseBalance(a.total_balance) - parseBalance(b.total_balance);
    } else if (key === "created_at") {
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
  { key: "business_name", label: "Business" },
  { key: "booth_type", label: "Booth Type" },
  { key: "total_balance", label: "Total Balance" },
  { key: "paid", label: "Paid" },
];

export function VendorTable({ vendors }: { vendors: Vendor[] }) {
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

  const sorted = sortVendors(vendors, sortKey, sortDir);

  const numberByVendorId = new Map(
    sortVendors(vendors, "created_at", "asc").map((v, i) => [v.id, i + 1])
  );

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <ArrowUpDown className="ml-1 inline h-3 w-3 opacity-40" />;
    return sortDir === "asc"
      ? <ArrowUp className="ml-1 inline h-3 w-3" />
      : <ArrowDown className="ml-1 inline h-3 w-3" />;
  }

  return (
    <>
      {/* Mobile card layout */}
      <div className="mt-6 space-y-4 md:hidden">
        {sorted.map((v) => (
          <Link
            key={v.id}
            href={`/admin/vendors/${v.id}`}
            className="glass card-hover block rounded-2xl p-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-brand-ink">{v.business_name}</h2>
              <StatusBadge status={v.status} />
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span>{v.booth_type}</span>
              <span>Booth: {v.booth_code || "—"}</span>
              <span>Balance: {v.total_balance || "—"}</span>
              <span>Paid: {v.paid || "No"}</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Submitted {new Date(v.created_at).toLocaleDateString()}
            </p>
          </Link>
        ))}
        {sorted.length === 0 && (
          <div className="glass rounded-2xl p-8 text-center text-muted-foreground">
            No vendor applications yet.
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
                  className="px-4 py-3 cursor-pointer select-none hover:text-brand-ink transition-colors"
                  onClick={() => handleSort(col.key)}
                >
                  {col.label}
                  <SortIcon col={col.key} />
                </th>
              ))}
              <th className="px-4 py-3">Booth #</th>
              <th className="px-4 py-3">Status</th>
              <th
                className="px-4 py-3 cursor-pointer select-none hover:text-brand-ink transition-colors"
                onClick={() => handleSort("created_at")}
              >
                Submitted Date
                <SortIcon col="created_at" />
              </th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {sorted.map((v) => (
              <tr key={v.id} className="border-b last:border-0">
                <td className="px-4 py-3 text-muted-foreground">{numberByVendorId.get(v.id)}</td>
                <td className="px-4 py-3 font-medium">{v.business_name}</td>
                <td className="px-4 py-3">{v.booth_type}</td>
                <td className="px-4 py-3">{v.total_balance || "—"}</td>
                <td className="px-4 py-3">{v.paid || "No"}</td>
                <td className="px-4 py-3 font-medium">{v.booth_code || "—"}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={v.status} />
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(v.created_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/vendors/${v.id}`}
                    className="text-brand-red hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
            {sorted.length === 0 && (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-muted-foreground">
                  No vendor applications yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
