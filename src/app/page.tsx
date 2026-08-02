"use client";

import { HiOutlineCurrencyDollar, HiOutlineShoppingCart, HiOutlineTrendingUp, HiOutlineUsers } from "react-icons/hi";
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { products, orders, analytics } from "@/data";

function Sparkline({ data }: { data: number[] }) {
  return (
    <ResponsiveContainer width="100%" height={40}>
      <AreaChart data={data.map((v) => ({ v }))}>
        <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="rgb(var(--primary))" stopOpacity={0.3} /><stop offset="100%" stopColor="rgb(var(--primary))" stopOpacity={0} /></linearGradient></defs>
        <Area type="monotone" dataKey="v" stroke="rgb(var(--primary))" fill="url(#sg)" strokeWidth={2} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function KpiCard({ title, value, change, icon: Icon, sparkline }: { title: string; value: string; change: number; icon: React.ElementType; sparkline: number[]; }) {
  const pos = change >= 0;
  return (
    <div className="stat-card flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-[rgb(var(--muted-foreground))]">{title}</span>
        <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center"><Icon className="w-5 h-5 text-primary-500" /></div>
      </div>
      <div><p className="text-2xl font-bold font-display text-[rgb(var(--foreground))]">{value}</p>
        <span className={`text-xs font-semibold ${pos ? "text-success" : "text-destructive"}`}>{pos ? "+" : ""}{change}%</span>
      </div>
      <Sparkline data={sparkline} />
    </div>
  );
}

function Badge({ status }: { status: string }) {
  const m: Record<string, string> = { Delivered: "badge-success", Processing: "badge-info", Shipped: "badge-warning", Cancelled: "badge-destructive", Returned: "badge-destructive" };
  return <span className={m[status] || "badge"}>{status}</span>;
}

export default function OverviewPage() {
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const avg = orders.length > 0 ? totalRevenue / orders.length : 0;
  const best = [...products].sort((a, b) => b.sales - a.sales).slice(0, 4);
  const recent = [...orders].sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()).slice(0, 5);
  const low = products.filter((p) => p.stock > 0 && p.stock <= p.reorderLevel);

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold font-display text-[rgb(var(--foreground))]">Good evening, Sarah 👋</h1><p className="text-sm text-[rgb(var(--muted-foreground))] mt-1">Here's what's happening with your store today.</p></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} change={12.5} icon={HiOutlineCurrencyDollar} sparkline={[28,31,29,34,32,37,42,38]} />
        <KpiCard title="Total Orders" value={orders.length.toString()} change={8.2} icon={HiOutlineShoppingCart} sparkline={[180,210,195,240,220,260,280,250]} />
        <KpiCard title="Avg. Order Value" value={`$${avg.toFixed(2)}`} change={-2.4} icon={HiOutlineTrendingUp} sparkline={[110,125,118,142,130,145,155,140]} />
        <KpiCard title="Returning Customers" value="68%" change={5.1} icon={HiOutlineUsers} sparkline={[60,63,65,64,66,67,68,68]} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="stat-card"><h3 className="text-lg font-semibold font-display text-[rgb(var(--foreground))] mb-4">Sales Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={analytics.revenueTrend}>
              <defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="rgb(var(--primary))" stopOpacity={0.3} /><stop offset="100%" stopColor="rgb(var(--primary))" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "rgb(var(--muted-foreground))" }} />
              <YAxis tick={{ fontSize: 12, fill: "rgb(var(--muted-foreground))" }} tickFormatter={(v: number) => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid rgb(var(--border))", backgroundColor: "rgb(var(--card))" }} />
              <Area type="monotone" dataKey="revenue" stroke="rgb(var(--primary))" fill="url(#rg)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="stat-card"><h3 className="text-lg font-semibold font-display text-[rgb(var(--foreground))] mb-4">Orders by Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart><Pie data={analytics.ordersByStatus} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value">
              {analytics.ordersByStatus.map((_, i) => <Cell key={i} fill={["#f97316","#3b82f6","#f59e0b","#ef4444","#8b5cf6"][i%5]} />)}
            </Pie><Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid rgb(var(--border))", backgroundColor: "rgb(var(--card))" }} /></PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 justify-center mt-2">
            {analytics.ordersByStatus.map((item, i) => <span key={item.name} className="text-xs flex items-center gap-1.5 text-[rgb(var(--muted-foreground))]"><span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ["#f97316","#3b82f6","#f59e0b","#ef4444","#8b5cf6"][i%5] }} />{item.name}</span>)}
          </div>
        </div>
        <div className="stat-card"><h3 className="text-lg font-semibold font-display text-[rgb(var(--foreground))] mb-4">Best-Selling Products</h3>
          <div className="space-y-3">{best.map((p) => <div key={p.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-[rgb(var(--muted))]"><img src={p.imageUrl} alt="" className="w-10 h-10 rounded-lg object-cover" /><div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{p.name}</p><p className="text-xs text-[rgb(var(--muted-foreground))]">{p.sales.toLocaleString()} sold</p></div><span className="text-sm font-semibold text-primary-500">${p.price}</span></div>)}</div>
        </div>
        <div className="stat-card"><h3 className="text-lg font-semibold font-display text-[rgb(var(--foreground))] mb-4">Low Stock Alerts</h3>
          <div className="space-y-3">{low.length === 0 && <p className="text-sm text-[rgb(var(--muted-foreground))]">All well stocked! 🎉</p>}{low.map((p) => <div key={p.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-[rgb(var(--muted))]"><img src={p.imageUrl} alt="" className="w-10 h-10 rounded-lg object-cover" /><div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{p.name}</p><p className="text-xs text-[rgb(var(--muted-foreground))]">Reorder at {p.reorderLevel}</p></div><span className={`text-sm font-bold ${p.stock <=5 ? "text-destructive":"text-warning"}`}>{p.stock} left</span></div>)}</div>
        </div>
        <div className="stat-card col-span-full"><h3 className="text-lg font-semibold font-display text-[rgb(var(--foreground))] mb-4">Recent Orders</h3>
          <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-[rgb(var(--border))]"><th className="text-left py-2 px-3 font-medium text-[rgb(var(--muted-foreground))]">Order</th><th className="text-left py-2 px-3 font-medium text-[rgb(var(--muted-foreground))]">Customer</th><th className="text-left py-2 px-3 font-medium text-[rgb(var(--muted-foreground))]">Total</th><th className="text-left py-2 px-3 font-medium text-[rgb(var(--muted-foreground))]">Status</th><th className="text-left py-2 px-3 font-medium text-[rgb(var(--muted-foreground))]">Date</th></tr></thead><tbody>{recent.map((o) => <tr key={o.id} className="border-b border-[rgb(var(--border))] hover:bg-[rgb(var(--muted))]"><td className="py-3 px-3 font-medium">{o.id}</td><td className="py-3 px-3 flex items-center gap-2"><img src={o.customerAvatar} alt="" className="w-6 h-6 rounded-full" />{o.customerName}</td><td className="py-3 px-3 font-semibold text-primary-500">${o.total.toFixed(2)}</td><td className="py-3 px-3"><Badge status={o.orderStatus} /></td><td className="py-3 px-3 text-[rgb(var(--muted-foreground))]">{new Date(o.orderDate).toLocaleDateString()}</td></tr>)}</tbody></table></div>
        </div>
      </div>
    </div>
  );
}