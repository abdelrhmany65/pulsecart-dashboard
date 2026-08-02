"use client";
import { useState } from "react";
import { useTheme } from "next-themes";
import { HiOutlineSave, HiOutlineCheck } from "react-icons/hi";
import { defaultSettings } from "@/data";

export default function SettingsPage() {
  const { setTheme } = useTheme();
  const [tab, setTab] = useState("store");
  const [s, setS] = useState(defaultSettings);
  const [toast, setToast] = useState("");
  const tabs = ["Store", "Notifications", "Appearance", "Shipping"];
  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(""), 2000); };

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold font-display text-[rgb(var(--foreground))]">Settings</h1></div>
      <div className="flex gap-1 bg-[rgb(var(--muted))] rounded-xl p-1 w-fit">{[...tabs].map(t => <button key={t} onClick={() => setTab(t.toLowerCase())} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${tab === t.toLowerCase() ? "bg-[rgb(var(--card))] shadow text-[rgb(var(--foreground))]" : "text-[rgb(var(--muted-foreground))]"}`}>{t}</button>)}</div>
      <div className="stat-card max-w-2xl space-y-4">
        {tab === "store" && <>
          <div><label className="text-sm font-medium text-[rgb(var(--muted-foreground))]">Store Name</label><input type="text" value={s.store.name} onChange={e => setS(prev => ({ ...prev, store: { ...prev.store, name: e.target.value } }))} className="w-full h-10 px-3 mt-1 rounded-xl bg-[rgb(var(--muted))] border border-transparent focus:border-primary-500 text-sm outline-none" /></div>
          <div><label className="text-sm font-medium text-[rgb(var(--muted-foreground))]">Support Email</label><input type="email" value={s.store.supportEmail} onChange={e => setS(prev => ({ ...prev, store: { ...prev.store, supportEmail: e.target.value } }))} className="w-full h-10 px-3 mt-1 rounded-xl bg-[rgb(var(--muted))] border border-transparent focus:border-primary-500 text-sm outline-none" /></div>
          <div><label className="text-sm font-medium text-[rgb(var(--muted-foreground))]">Currency</label><select value={s.store.currency} onChange={e => setS(prev => ({ ...prev, store: { ...prev.store, currency: e.target.value } }))} className="w-full h-10 px-3 mt-1 rounded-xl bg-[rgb(var(--muted))] border border-transparent text-sm outline-none"><option value="USD">USD ($)</option><option value="EUR">EUR (€)</option><option value="GBP">GBP (£)</option></select></div>
          <div><label className="text-sm font-medium text-[rgb(var(--muted-foreground))]">Timezone</label><select value={s.store.timezone} onChange={e => setS(prev => ({ ...prev, store: { ...prev.store, timezone: e.target.value } }))} className="w-full h-10 px-3 mt-1 rounded-xl bg-[rgb(var(--muted))] border border-transparent text-sm outline-none"><option value="America/New_York">Eastern</option><option value="America/Chicago">Central</option><option value="America/Los_Angeles">Pacific</option><option value="Europe/London">London</option></select></div>
          <button onClick={() => showToast("Store settings saved!")} className="flex items-center gap-2 bg-primary-500 text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-600"><HiOutlineSave className="w-4 h-4" />Save</button>
        </>}
        {tab === "notifications" && <>
          {Object.entries(s.notifications).map(([k, v]) => <div key={k} className="flex items-center justify-between py-2"><span className="text-sm font-medium capitalize">{k.replace(/([A-Z])/g, " $1").trim()}</span><button onClick={() => setS(prev => ({ ...prev, notifications: { ...prev.notifications, [k]: !v } }))} className={`relative w-11 h-6 rounded-full transition-colors ${v ? "bg-primary-500" : "bg-[rgb(var(--border))]"}`}><span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${v ? "translate-x-5" : ""}`} /></button></div>)}
          <button onClick={() => showToast("Notification preferences saved!")} className="flex items-center gap-2 bg-primary-500 text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-600 mt-2"><HiOutlineSave className="w-4 h-4" />Save</button>
        </>}
        {tab === "appearance" && <>
          <div><label className="text-sm font-medium text-[rgb(var(--muted-foreground))]">Theme</label><div className="flex gap-2 mt-2">{(["light", "dark", "system"] as const).map(t => <button key={t} onClick={() => { setS(prev => ({ ...prev, appearance: { ...prev.appearance, theme: t } })); setTheme(t); }} className={`px-4 py-2 rounded-lg text-sm font-medium capitalize ${s.appearance.theme === t ? "bg-primary-500 text-white" : "bg-[rgb(var(--muted))] text-[rgb(var(--foreground))]"}`}>{t}</button>)}</div></div>
          <div className="flex items-center justify-between py-2"><span className="text-sm font-medium">Compact Sidebar</span><button onClick={() => setS(prev => ({ ...prev, appearance: { ...prev.appearance, compactSidebar: !prev.appearance.compactSidebar } }))} className={`relative w-11 h-6 rounded-full transition-colors ${s.appearance.compactSidebar ? "bg-primary-500" : "bg-[rgb(var(--border))]"}`}><span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${s.appearance.compactSidebar ? "translate-x-5" : ""}`} /></button></div>
          <button onClick={() => showToast("Appearance saved!")} className="flex items-center gap-2 bg-primary-500 text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-600"><HiOutlineSave className="w-4 h-4" />Save</button>
        </>}
        {tab === "shipping" && <>
          <div><label className="text-sm font-medium text-[rgb(var(--muted-foreground))]">Free Shipping Threshold ($)</label><input type="number" value={s.shipping.freeShippingThreshold} onChange={e => setS(prev => ({ ...prev, shipping: { ...prev.shipping, freeShippingThreshold: parseFloat(e.target.value) || 0 } }))} className="w-full h-10 px-3 mt-1 rounded-xl bg-[rgb(var(--muted))] border border-transparent focus:border-primary-500 text-sm outline-none" /></div>
          <div><label className="text-sm font-medium text-[rgb(var(--muted-foreground))]">Default Delivery Fee ($)</label><input type="number" step="0.01" value={s.shipping.defaultDeliveryFee} onChange={e => setS(prev => ({ ...prev, shipping: { ...prev.shipping, defaultDeliveryFee: parseFloat(e.target.value) || 0 } }))} className="w-full h-10 px-3 mt-1 rounded-xl bg-[rgb(var(--muted))] border border-transparent focus:border-primary-500 text-sm outline-none" /></div>
          <div><label className="text-sm font-medium text-[rgb(var(--muted-foreground))]">Estimated Delivery Days</label><input type="text" value={s.shipping.estimatedDeliveryDays} onChange={e => setS(prev => ({ ...prev, shipping: { ...prev.shipping, estimatedDeliveryDays: e.target.value } }))} className="w-full h-10 px-3 mt-1 rounded-xl bg-[rgb(var(--muted))] border border-transparent focus:border-primary-500 text-sm outline-none" /></div>
          <button onClick={() => showToast("Shipping saved!")} className="flex items-center gap-2 bg-primary-500 text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-600"><HiOutlineSave className="w-4 h-4" />Save</button>
        </>}
      </div>
      {toast && <div className="fixed bottom-6 right-6 bg-success text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 z-50 animate-fade-in"><HiOutlineCheck className="w-5 h-5" />{toast}</div>}
    </div>
  );
}