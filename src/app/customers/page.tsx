"use client";

import { useState } from "react";
import { HiOutlineSearch, HiOutlineEye } from "react-icons/hi";
import { customers } from "@/data";
import type { Customer } from "@/types";

const segB: Record<string, string> = { VIP: "badge-warning", Returning: "badge-success", New: "badge-info", "At Risk": "badge-destructive" };

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [segFilter, setSegFilter] = useState("All");
  const [sortBy, setSortBy] = useState<"name" | "total">("name");
  const [selected, setSelected] = useState<Customer | null>(null);

  const segments = ["All", "VIP", "Returning", "New", "At Risk"];
  const filtered = customers
    .filter((c) => {
      if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.email.toLowerCase().includes(search.toLowerCase())) return false;
      if (segFilter !== "All" && c.segment !== segFilter) return false;
      return true;
    })
    .sort((a, b) => sortBy === "name" ? a.name.localeCompare(b.name) : b.totalSpent - a.totalSpent);

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold font-display text-[rgb(var(--foreground))]">Customers</h1><p className="text-sm text-[rgb(var(--muted-foreground))]">{filtered.length} customers</p></div>
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]"><HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--muted-foreground))]" /><input type="text" placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full h-10 pl-9 pr-4 rounded-xl bg-[rgb(var(--muted))] border border-transparent focus:border-primary-500 text-sm outline-none" /></div>
        <select value={segFilter} onChange={(e) => setSegFilter(e.target.value)} className="h-10 px-3 rounded-xl bg-[rgb(var(--muted))] border border-transparent text-sm outline-none">{segments.map((s) => <option key={s} value={s}>{s === "All" ? "All Segments" : s}</option>)}</select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value as "name" | "total")} className="h-10 px-3 rounded-xl bg-[rgb(var(--muted))] border border-transparent text-sm outline-none"><option value="name">Sort: Name</option><option value="total">Sort: Total Spent</option></select>
      </div>
      <div className="stat-card overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-[rgb(var(--border))]"><th className="text-left py-2 px-3">Customer</th><th className="text-left py-2 px-3">Email</th><th className="text-left py-2 px-3">Orders</th><th className="text-left py-2 px-3">Total Spent</th><th className="text-left py-2 px-3">Segment</th><th className="text-left py-2 px-3">Status</th><th className="text-left py-2 px-3">Last Order</th><th className="text-left py-2 px-3">Actions</th></tr></thead><tbody>{filtered.map((c) => <tr key={c.id} className="border-b border-[rgb(var(--border))] hover:bg-[rgb(var(--muted))]"><td className="py-3 px-3 flex items-center gap-2"><img src={c.avatar} alt={c.name} className="w-7 h-7 rounded-full" /><span className="font-medium">{c.name}</span></td><td className="py-3 px-3 text-xs">{c.email}</td><td className="py-3 px-3">{c.ordersCount}</td><td className="py-3 px-3 font-semibold text-primary-500">${c.totalSpent}</td><td className="py-3 px-3"><span className={segB[c.segment] || "badge"}>{c.segment}</span></td><td className="py-3 px-3"><span className={c.status === "Active" ? "badge-success" : "badge-destructive"}>{c.status}</span></td><td className="py-3 px-3 text-[rgb(var(--muted-foreground))]">{c.lastOrder}</td><td className="py-3 px-3"><button onClick={() => setSelected(c)} className="p-1.5 rounded-lg hover:bg-[rgb(var(--muted))]"><HiOutlineEye className="w-4 h-4" /></button></td></tr>)}</tbody></table></div>

      {selected && (
        <>
          <div className="drawer-overlay" onClick={() => setSelected(null)} />
          <div className="drawer-panel p-6">
            <button onClick={() => setSelected(null)} className="text-2xl text-[rgb(var(--muted-foreground))] mb-4">&times;</button>
            <div className="flex items-center gap-3 mb-4"><img src={selected.avatar} alt={selected.name} className="w-16 h-16 rounded-full" /><div><h2 className="text-xl font-bold font-display">{selected.name}</h2><p className="text-sm text-[rgb(var(--muted-foreground))]">{selected.email}</p></div></div>
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Segment</p><span className={segB[selected.segment] || "badge"}>{selected.segment}</span></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Status</p><span className={selected.status === "Active" ? "badge-success" : "badge-destructive"}>{selected.status}</span></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Lifetime Value</p><p className="font-bold text-primary-500">${selected.lifetimeValue}</p></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Avg Order</p><p className="font-medium">${selected.averageOrderValue.toFixed(2)}</p></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Total Orders</p><p className="font-medium">{selected.ordersCount}</p></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Total Spent</p><p className="font-medium">${selected.totalSpent}</p></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Last Order</p><p className="font-medium">{selected.lastOrder}</p></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Favorite</p><p className="font-medium">{selected.favoriteCategory}</p></div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}