"use client";
import { useState } from "react";
import { HiOutlineSearch, HiOutlineViewGrid, HiOutlineViewList, HiOutlineStar } from "react-icons/hi";
import { products } from "@/data";
import type { Product } from "@/types";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [stockFilter, setStockFilter] = useState("All");
  const [viewGrid, setViewGrid] = useState(true);
  const [selected, setSelected] = useState<Product | null>(null);
  const [localProducts, setLocalProducts] = useState(products);
  const categories = ["All", ...new Set(products.map(p => p.category))];
  const filtered = localProducts.filter(p => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (catFilter !== "All" && p.category !== catFilter) return false;
    if (stockFilter === "In Stock" && p.stock === 0) return false;
    if (stockFilter === "Out of Stock" && p.stock > 0) return false;
    if (stockFilter === "Low Stock" && (p.stock === 0 || p.stock > p.reorderLevel)) return false;
    return true;
  });
  const toggleFeatured = (id: string) => setLocalProducts(prev => prev.map(p => p.id === id ? { ...p, featured: !p.featured } : p));

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold font-display text-[rgb(var(--foreground))]">Products</h1><p className="text-sm text-[rgb(var(--muted-foreground))]">{filtered.length} products</p></div>
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]"><HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--muted-foreground))]" /><input type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} className="w-full h-10 pl-9 pr-4 rounded-xl bg-[rgb(var(--muted))] border border-transparent focus:border-primary-500 text-sm outline-none" /></div>
        <select value={catFilter} onChange={e => setCatFilter(e.target.value)} className="h-10 px-3 rounded-xl bg-[rgb(var(--muted))] border border-transparent text-sm outline-none"><option value="All">All Categories</option>{categories.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}</select>
        <select value={stockFilter} onChange={e => setStockFilter(e.target.value)} className="h-10 px-3 rounded-xl bg-[rgb(var(--muted))] border border-transparent text-sm outline-none"><option value="All">All Stock</option><option value="In Stock">In Stock</option><option value="Low Stock">Low Stock</option><option value="Out of Stock">Out of Stock</option></select>
        <div className="flex gap-1 bg-[rgb(var(--muted))] rounded-xl p-1">
          <button onClick={() => setViewGrid(true)} className={`p-2 rounded-lg ${viewGrid ? "bg-[rgb(var(--card))] shadow" : ""}`}><HiOutlineViewGrid className="w-4 h-4" /></button>
          <button onClick={() => setViewGrid(false)} className={`p-2 rounded-lg ${!viewGrid ? "bg-[rgb(var(--card))] shadow" : ""}`}><HiOutlineViewList className="w-4 h-4" /></button>
        </div>
      </div>
      {viewGrid ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(p => (
            <div key={p.id} className="stat-card cursor-pointer" onClick={() => setSelected(p)}>
              <img src={p.imageUrl} alt={p.name} className="w-full h-40 object-cover rounded-xl mb-3" />
              <div className="flex items-start justify-between"><div><p className="font-semibold text-sm">{p.name}</p><p className="text-xs text-[rgb(var(--muted-foreground))]">{p.category}</p></div><button onClick={e => { e.stopPropagation(); toggleFeatured(p.id); }} className="text-lg">{p.featured ? "⭑" : "☆"}</button></div>
              <div className="flex items-center justify-between mt-2"><span className="font-bold text-primary-500">${p.price}</span><span className={`text-xs ${p.stock === 0 ? "text-destructive" : p.stock <= p.reorderLevel ? "text-warning" : "text-success"}`}>{p.stock === 0 ? "Out of stock" : p.stock <= p.reorderLevel ? "Low: "+p.stock : p.stock+" in stock"}</span></div>
              <div className="flex items-center gap-1 mt-1"><HiOutlineStar className="w-4 h-4 text-yellow-500" /><span className="text-sm">{p.rating}</span><span className="text-xs text-[rgb(var(--muted-foreground))]">({p.sales} sold)</span></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="stat-card overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-[rgb(var(--border))]"><th className="text-left py-2 px-3">Product</th><th className="text-left py-2 px-3">SKU</th><th className="text-left py-2 px-3">Category</th><th className="text-left py-2 px-3">Price</th><th className="text-left py-2 px-3">Stock</th><th className="text-left py-2 px-3">Rating</th></tr></thead><tbody>{filtered.map(p => <tr key={p.id} className="border-b border-[rgb(var(--border))] hover:bg-[rgb(var(--muted))] cursor-pointer" onClick={() => setSelected(p)}><td className="py-3 px-3 flex items-center gap-2"><img src={p.imageUrl} alt="" className="w-8 h-8 rounded-lg object-cover" /><span className="font-medium">{p.name}</span></td><td className="py-3 px-3 text-xs">{p.sku}</td><td className="py-3 px-3">{p.category}</td><td className="py-3 px-3 font-semibold text-primary-500">${p.price}</td><td className="py-3 px-3"><span className={`text-xs ${p.stock===0?"text-destructive":p.stock<=p.reorderLevel?"text-warning":"text-success"}`}>{p.stock}</span></td><td className="py-3 px-3"><HiOutlineStar className="w-4 h-4 text-yellow-500 inline" /> {p.rating}</td></tr>)}</tbody></table></div>
      )}
      {selected && (
        <>
          <div className="drawer-overlay" onClick={() => setSelected(null)} />
          <div className="drawer-panel p-6">
            <button onClick={() => setSelected(null)} className="text-2xl text-[rgb(var(--muted-foreground))] mb-4">&times;</button>
            <img src={selected.imageUrl} alt={selected.name} className="w-full h-56 object-cover rounded-xl mb-4" />
            <h2 className="text-xl font-bold font-display">{selected.name}</h2>
            <p className="text-sm text-[rgb(var(--muted-foreground))] mt-1">{selected.description}</p>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">SKU</p><p className="font-medium">{selected.sku}</p></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Category</p><p className="font-medium">{selected.category}</p></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Price</p><p className="font-bold text-primary-500">${selected.price}</p></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Stock</p><p className="font-medium">{selected.stock}</p></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Rating</p><p className="font-medium">⭐ {selected.rating}</p></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Sales</p><p className="font-medium">{selected.sales.toLocaleString()}</p></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Status</p><p className="font-medium">{selected.status}</p></div>
              <div><p className="text-xs text-[rgb(var(--muted-foreground))]">Featured</p><p className="font-medium">{selected.featured ? "Yes" : "No"}</p></div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}