"use client";
import { useState } from "react";
import { HiOutlineSearch, HiOutlineCube, HiOutlineExclamation, HiOutlineArchive } from "react-icons/hi";
import { inventory as initialInventory } from "@/data";

const stB: Record<string, string> = { "In Stock": "badge-success", "Low Stock": "badge-warning", "Out of Stock": "badge-destructive" };

export default function InventoryPage() {
  const [search, setSearch] = useState("");
  const [cf, setCf] = useState("All");
  const [sf, setSf] = useState("All");
  const [inv, setInv] = useState(initialInventory);
  const [adjId, setAdjId] = useState<string | null>(null);
  const [adj, setAdj] = useState(0);
  const total = inv.length, low = inv.filter(i => i.stockStatus === "Low Stock").length, out = inv.filter(i => i.stockStatus === "Out of Stock").length, val = inv.reduce((s, i) => s + i.inventoryValue, 0);
  const cats = ["All", ...new Set(inv.map(i => i.category))];
  const filtered = inv.filter(i => {
    if (search && !i.productName.toLowerCase().includes(search.toLowerCase())) return false;
    if (cf !== "All" && i.category !== cf) return false;
    if (sf !== "All" && i.stockStatus !== sf) return false;
    return true;
  });
  const apply = () => { if (!adjId) return; setInv(prev => prev.map(i => i.productId === adjId ? { ...i, currentStock: Math.max(0, i.currentStock + adj), stockStatus: (i.currentStock + adj) === 0 ? "Out of Stock" as const : (i.currentStock + adj) <= i.reorderLevel ? "Low Stock" as const : "In Stock" as const, inventoryValue: Math.max(0, i.currentStock + adj) * i.price } : i)); setAdjId(null); setAdj(0); };

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold font-display text-[rgb(var(--foreground))]">Inventory</h1></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stat-card"><div className="flex items-center gap-2 text-sm text-[rgb(var(--muted-foreground))]"><HiOutlineCube className="w-5 h-5 text-primary-500" />Total Products</div><p className="text-2xl font-bold mt-2">{total}</p></div>
        <div className="stat-card"><div className="flex items-center gap-2 text-sm text-[rgb(var(--muted-foreground))]"><HiOutlineExclamation className="w-5 h-5 text-warning" />Low Stock</div><p className="text-2xl font-bold mt-2 text-warning">{low}</p></div>
        <div className="stat-card"><div className="flex items-center gap-2 text-sm text-[rgb(var(--muted-foreground))]"><HiOutlineArchive className="w-5 h-5 text-destructive" />Out of Stock</div><p className="text-2xl font-bold mt-2 text-destructive">{out}</p></div>
        <div className="stat-card"><div className="flex items-center gap-2 text-sm text-[rgb(var(--muted-foreground))]">Inventory Value</div><p className="text-2xl font-bold mt-2 text-primary-500">${val.toLocaleString()}</p></div>
      </div>
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]"><HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--muted-foreground))]" /><input type="text" placeholder="Search inventory..." value={search} onChange={e => setSearch(e.target.value)} className="w-full h-10 pl-9 pr-4 rounded-xl bg-[rgb(var(--muted))] border border-transparent focus:border-primary-500 text-sm outline-none" /></div>
        <select value={cf} onChange={e => setCf(e.target.value)} className="h-10 px-3 rounded-xl bg-[rgb(var(--muted))] border border-transparent text-sm outline-none"><option value="All">All</option>{cats.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}</select>
        <select value={sf} onChange={e => setSf(e.target.value)} className="h-10 px-3 rounded-xl bg-[rgb(var(--muted))] border border-transparent text-sm outline-none"><option value="All">All</option><option value="In Stock">In Stock</option><option value="Low Stock">Low Stock</option><option value="Out of Stock">Out of Stock</option></select>
      </div>
      <div className="stat-card overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-[rgb(var(--border))]"><th className="text-left py-2 px-3">Product</th><th className="text-left py-2 px-3">SKU</th><th className="text-left py-2 px-3">Category</th><th className="text-left py-2 px-3">Stock</th><th className="text-left py-2 px-3">Status</th><th className="text-left py-2 px-3">Value</th><th className="text-left py-2 px-3">Action</th></tr></thead><tbody>{filtered.map(i => <tr key={i.productId} className="border-b border-[rgb(var(--border))] hover:bg-[rgb(var(--muted))]"><td className="py-3 px-3 font-medium">{i.productName}</td><td className="py-3 px-3 text-xs">{i.sku}</td><td className="py-3 px-3">{i.category}</td><td className="py-3 px-3 font-semibold">{i.currentStock}</td><td className="py-3 px-3"><span className={stB[i.stockStatus] || "badge"}>{i.stockStatus}</span></td><td className="py-3 px-3 font-semibold text-primary-500">${i.inventoryValue.toFixed(2)}</td><td className="py-3 px-3"><button onClick={() => { setAdjId(i.productId); setAdj(0); }} className="text-xs bg-primary-500 text-white px-3 py-1 rounded-lg hover:bg-primary-600">Adjust</button></td></tr>)}</tbody></table></div>
      {adjId && (
        <>
          <div className="drawer-overlay" onClick={() => setAdjId(null)} />
          <div className="drawer-panel p-6 max-w-sm">
            <button onClick={() => setAdjId(null)} className="text-2xl text-[rgb(var(--muted-foreground))] mb-4">&times;</button>
            <h3 className="text-lg font-bold mb-4">Adjust Stock</h3>
            <p className="text-sm text-[rgb(var(--muted-foreground))] mb-3">Product: {inv.find(i => i.productId === adjId)?.productName}</p>
            <input type="number" value={adj} onChange={e => setAdj(parseInt(e.target.value) || 0)} className="w-full h-10 px-3 rounded-xl bg-[rgb(var(--muted))] border border-transparent focus:border-primary-500 text-sm outline-none mb-3" placeholder="+/- quantity" />
            <button onClick={apply} className="w-full bg-primary-500 text-white py-2 rounded-xl font-semibold hover:bg-primary-600">Apply</button>
          </div>
        </>
      )}
    </div>
  );
}