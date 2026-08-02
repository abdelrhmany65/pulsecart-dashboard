"use client";
import { useState } from "react";
import { HiOutlineSearch, HiOutlineEye } from "react-icons/hi";
import { orders as initialOrders } from "@/data";
import type { Order } from "@/types";

const statusMap: Record<string, string> = { Delivered: "badge-success", Processing: "badge-info", Shipped: "badge-warning", Cancelled: "badge-destructive", Returned: "badge-destructive" };
const payMap: Record<string, string> = { Paid: "badge-success", Pending: "badge-warning", Refunded: "badge-destructive" };

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState<Order | null>(null);
  const [localOrders, setLocalOrders] = useState(initialOrders);
  const statuses = ["All", "Processing", "Shipped", "Delivered", "Cancelled", "Returned"];
  const filtered = localOrders.filter((o) => {
    if (search && !o.id.toLowerCase().includes(search.toLowerCase()) && !o.customerName.toLowerCase().includes(search.toLowerCase())) return false;
    if (statusFilter !== "All" && o.orderStatus !== statusFilter) return false;
    return true;
  });
  const updateStatus = (id: string, ns: Order["orderStatus"]) =>
    setLocalOrders((prev) => prev.map((o) => (o.id === id ? { ...o, orderStatus: ns, timeline: [...o.timeline, { status: ns, date: new Date().toISOString().split("T")[0], description: "Updated to " + ns }] } : o)));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-[rgb(var(--foreground))]">Orders</h1>
        <p className="text-sm text-[rgb(var(--muted-foreground))]">{filtered.length} orders</p>
      </div>
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--muted-foreground))]" />
          <input type="text" placeholder="Search orders..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full h-10 pl-9 pr-4 rounded-xl bg-[rgb(var(--muted))] border border-transparent focus:border-primary-500 text-sm outline-none" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="h-10 px-3 rounded-xl bg-[rgb(var(--muted))] border border-transparent text-sm outline-none">
          {statuses.map((s) => <option key={s} value={s}>{s === "All" ? "All Statuses" : s}</option>)}
        </select>
      </div>
      <div className="stat-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[rgb(var(--border))]">
              <th className="text-left py-2 px-3">Order</th>
              <th className="text-left py-2 px-3">Customer</th>
              <th className="text-left py-2 px-3">Items</th>
              <th className="text-left py-2 px-3">Total</th>
              <th className="text-left py-2 px-3">Payment</th>
              <th className="text-left py-2 px-3">Status</th>
              <th className="text-left py-2 px-3">Date</th>
              <th className="text-left py-2 px-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o.id} className="border-b border-[rgb(var(--border))] hover:bg-[rgb(var(--muted))]">
                <td className="py-3 px-3 font-medium">{o.id}</td>
                <td className="py-3 px-3 flex items-center gap-2">
                  <img src={o.customerAvatar} alt={o.customerName} className="w-6 h-6 rounded-full" />
                  {o.customerName}
                </td>
                <td className="py-3 px-3">{o.productCount}</td>
                <td className="py-3 px-3 font-semibold text-primary-500">${o.total.toFixed(2)}</td>
                <td className="py-3 px-3"><span className={payMap[o.paymentStatus] || "badge"}>{o.paymentStatus}</span></td>
                <td className="py-3 px-3"><span className={statusMap[o.orderStatus] || "badge"}>{o.orderStatus}</span></td>
                <td className="py-3 px-3 text-[rgb(var(--muted-foreground))]">{o.orderDate}</td>
                <td className="py-3 px-3">
                  <button onClick={() => setSelected(o)} className="p-1.5 rounded-lg hover:bg-[rgb(var(--muted))]" aria-label="View order details">
                    <HiOutlineEye className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected && (
        <>
          <div className="drawer-overlay" onClick={() => setSelected(null)} />
          <div className="drawer-panel p-6">
            <button onClick={() => setSelected(null)} className="text-2xl text-[rgb(var(--muted-foreground))] mb-4" aria-label="Close drawer">&times;</button>
            <h2 className="text-xl font-bold font-display">Order {selected.id}</h2>
            <div className="flex items-center gap-2 mt-2">
              <img src={selected.customerAvatar} alt={selected.customerName} className="w-6 h-6 rounded-full" />
              <span className="font-medium">{selected.customerName}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Total</p><p className="font-bold text-primary-500">${selected.total.toFixed(2)}</p></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Shipping</p><p className="font-medium">{selected.shippingMethod}</p></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Payment</p><span className={payMap[selected.paymentStatus] || "badge"}>{selected.paymentStatus}</span></div>
              <div>
                <p className="text-xs text-[rgb(var(--muted-foreground))]">Status</p>
                <select value={selected.orderStatus} onChange={(e) => updateStatus(selected.id, e.target.value as Order["orderStatus"])} className="h-8 px-2 rounded-lg bg-[rgb(var(--muted))] text-sm border border-transparent outline-none">
                  {["Processing", "Shipped", "Delivered", "Cancelled", "Returned"].map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <h3 className="font-semibold mt-6 mb-2">Items</h3>
            <div className="space-y-2">
              {selected.items.map((it, i) => (
                <div key={i} className="flex justify-between text-sm py-1 border-b border-[rgb(var(--border))]">
                  <span>{it.productName} x{it.quantity}</span>
                  <span className="font-medium">${it.price.toFixed(2)}</span>
                </div>
              ))}
            </div>
            <h3 className="font-semibold mt-6 mb-2">Timeline</h3>
            <div className="space-y-2">
              {selected.timeline.map((t, i) => (
                <div key={i} className="flex gap-3 text-sm">
                  <span className="text-xs text-[rgb(var(--muted-foreground))] w-20 flex-shrink-0">{t.date}</span>
                  <div><p className="font-medium">{t.status}</p><p className="text-xs text-[rgb(var(--muted-foreground))]">{t.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}