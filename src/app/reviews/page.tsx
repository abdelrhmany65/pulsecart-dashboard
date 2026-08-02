"use client";
import { useState } from "react";
import { HiOutlineSearch, HiOutlineStar, HiOutlineEye, HiOutlineCheck, HiOutlineBan } from "react-icons/hi";
import { reviews as initialReviews } from "@/data";
import type { Review } from "@/types";

const statMap: Record<string, string> = { Published: "badge-success", Pending: "badge-warning", Flagged: "badge-destructive" };

export default function ReviewsPage() {
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [localReviews, setLocalReviews] = useState(initialReviews);
  const [selected, setSelected] = useState<Review | null>(null);

  const filtered = localReviews.filter((r) => {
    if (search && !r.productName.toLowerCase().includes(search.toLowerCase()) && !r.customerName.toLowerCase().includes(search.toLowerCase())) return false;
    if (ratingFilter !== "All" && r.rating !== parseInt(ratingFilter)) return false;
    if (statusFilter !== "All" && r.status !== statusFilter) return false;
    return true;
  });

  const approve = (id: string) => setLocalReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status: "Published" as const } : r)));
  const hide = (id: string) => setLocalReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status: "Flagged" as const } : r)));

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold font-display text-[rgb(var(--foreground))]">Reviews</h1><p className="text-sm text-[rgb(var(--muted-foreground))]">{filtered.length} reviews</p></div>
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]"><HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--muted-foreground))]" /><input type="text" placeholder="Search reviews..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full h-10 pl-9 pr-4 rounded-xl bg-[rgb(var(--muted))] border border-transparent focus:border-primary-500 text-sm outline-none" /></div>
        <select value={ratingFilter} onChange={(e) => setRatingFilter(e.target.value)} className="h-10 px-3 rounded-xl bg-[rgb(var(--muted))] border border-transparent text-sm outline-none"><option value="All">All Ratings</option><option value="5">5 Stars</option><option value="4">4 Stars</option><option value="3">3 Stars</option><option value="2">2 Stars</option></select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="h-10 px-3 rounded-xl bg-[rgb(var(--muted))] border border-transparent text-sm outline-none"><option value="All">All Statuses</option><option value="Published">Published</option><option value="Pending">Pending</option><option value="Flagged">Flagged</option></select>
      </div>
      <div className="space-y-3">{filtered.map((r) => (<div key={r.id} className="stat-card"><div className="flex items-start justify-between"><div className="flex items-center gap-3"><img src={r.customerAvatar} alt={r.customerName} className="w-10 h-10 rounded-full" /><div><p className="font-semibold text-sm">{r.customerName}</p><p className="text-xs text-[rgb(var(--muted-foreground))]">{r.productName}</p></div></div><span className={statMap[r.status] || "badge"}>{r.status}</span></div><div className="flex items-center gap-1 mt-2">{Array.from({ length: 5 }).map((_, i) => (<HiOutlineStar key={i} className={`w-4 h-4 ${i < r.rating ? "text-yellow-500 fill-yellow-500" : "text-[rgb(var(--border))]"}`} />))}</div><p className="text-sm mt-2">{r.excerpt}</p><div className="flex items-center justify-between mt-3"><span className="text-xs text-[rgb(var(--muted-foreground))]">{r.date}</span><div className="flex gap-2"><button onClick={() => setSelected(r)} className="p-1.5 rounded-lg hover:bg-[rgb(var(--muted))]" aria-label="View review details"><HiOutlineEye className="w-4 h-4" /></button>{r.status === "Pending" && <button onClick={() => approve(r.id)} className="p-1.5 rounded-lg hover:bg-green-50 text-success" aria-label="Approve review"><HiOutlineCheck className="w-4 h-4" /></button>}{r.status !== "Flagged" && <button onClick={() => hide(r.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-destructive" aria-label="Hide review"><HiOutlineBan className="w-4 h-4" /></button>}</div></div></div>))}</div>
      {selected && (<><div className="drawer-overlay" onClick={() => setSelected(null)} /><div className="drawer-panel p-6"><button onClick={() => setSelected(null)} className="text-2xl mb-4" aria-label="Close drawer">&times;</button><div className="flex items-center gap-3 mb-4"><img src={selected.customerAvatar} alt={selected.customerName} className="w-12 h-12 rounded-full" /><div><h2 className="text-lg font-bold">{selected.customerName}</h2><p className="text-sm text-[rgb(var(--muted-foreground))]">{selected.productName}</p></div></div><div className="flex gap-1 mb-3">{Array.from({ length: 5 }).map((_, i) => (<HiOutlineStar key={i} className={`w-5 h-5 ${i < selected.rating ? "text-yellow-500 fill-yellow-500" : "text-[rgb(var(--border))]"}`} />))}</div><p className="text-sm mb-2">{selected.excerpt}</p><div className="flex gap-4 text-sm"><span className="text-[rgb(var(--muted-foreground))]">Date: {selected.date}</span><span className={statMap[selected.status] || ""}>{selected.status}</span></div><div className="flex gap-2 mt-4">{selected.status === "Pending" && <button onClick={() => { approve(selected.id); setSelected(null); }} className="bg-success text-white px-4 py-2 rounded-xl text-sm font-semibold">Approve</button>}{selected.status !== "Flagged" && <button onClick={() => { hide(selected.id); setSelected(null); }} className="bg-destructive text-white px-4 py-2 rounded-xl text-sm font-semibold">Hide</button>}</div></div></>)}
    </div>
  );
}
