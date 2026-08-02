"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, Legend, RadialBarChart, RadialBar } from "recharts";
import { analytics } from "@/data";

const COLORS = ["#f97316", "#fb923c", "#3b82f6", "#22c55e", "#f59e0b", "#8b5cf6", "#ec4899", "#14b8a6", "#6366f1"];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold font-display text-[rgb(var(--foreground))]">Analytics</h1><p className="text-sm text-[rgb(var(--muted-foreground))]">Store performance insights</p></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <div className="stat-card"><h3 className="text-lg font-semibold font-display mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={analytics.revenueTrend}><defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f97316" stopOpacity={0.3} /><stop offset="100%" stopColor="#f97316" stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" /><XAxis dataKey="month" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} tickFormatter={(v: number) => `$${(v/1000).toFixed(0)}k`} /><Tooltip /><Area type="monotone" dataKey="revenue" stroke="#f97316" fill="url(#ar)" strokeWidth={2} /></AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Orders Trend */}
        <div className="stat-card"><h3 className="text-lg font-semibold font-display mb-4">Orders Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={analytics.revenueTrend}><CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" /><XAxis dataKey="month" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} /><Tooltip /><Line type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={2} dot={{ fill: "#3b82f6" }} /></LineChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue by Category */}
        <div className="stat-card"><h3 className="text-lg font-semibold font-display mb-4">Revenue by Category</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart><Pie data={analytics.revenueByCategory} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>{analytics.revenueByCategory.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip /></PieChart>
          </ResponsiveContainer>
        </div>

        {/* Conversion Funnel */}
        <div className="stat-card"><h3 className="text-lg font-semibold font-display mb-4">Conversion Funnel</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={analytics.conversionFunnel} layout="vertical" margin={{ left: 80 }}><CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" /><XAxis type="number" tick={{ fontSize: 12 }} tickFormatter={(v: number) => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v.toString()} /><YAxis type="category" dataKey="stage" tick={{ fontSize: 12 }} /><Tooltip /><Bar dataKey="value" fill="#f97316" radius={[0, 8, 8, 0]} /></BarChart>
          </ResponsiveContainer>
        </div>

        {/* Customer Retention */}
        <div className="stat-card"><h3 className="text-lg font-semibold font-display mb-4">Customer Retention</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={analytics.customerRetention}><CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" /><XAxis dataKey="month" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} /><Tooltip /><Legend /><Bar dataKey="new" fill="#f97316" name="New" radius={[4, 4, 0, 0]} /><Bar dataKey="returning" fill="#22c55e" name="Returning" radius={[4, 4, 0, 0]} /></BarChart>
          </ResponsiveContainer>
        </div>

        {/* Traffic Sources */}
        <div className="stat-card"><h3 className="text-lg font-semibold font-display mb-4">Traffic Sources</h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadialBarChart cx="50%" cy="50%" innerRadius="30%" outerRadius="90%" data={analytics.trafficSources} barSize={15}><RadialBar background dataKey="percentage" label={{ position: "insideStart", fill: "#fff", fontSize: 10 }}>{analytics.trafficSources.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</RadialBar><Legend /><Tooltip /></RadialBarChart>
          </ResponsiveContainer>
        </div>

        {/* Sales by Country */}
        <div className="stat-card"><h3 className="text-lg font-semibold font-display mb-4">Sales by Country</h3>
          <div className="space-y-2">
            {analytics.salesByCountry.map((c) => (
              <div key={c.country} className="flex items-center gap-3 py-1"><span className="text-lg">{c.flag}</span><span className="flex-1 text-sm">{c.country}</span><span className="text-sm font-semibold">${c.value.toLocaleString()}</span></div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="stat-card"><h3 className="text-lg font-semibold font-display mb-4">Top Performing Products</h3>
          <div className="space-y-3">
            {analytics.topProducts.map((p, i) => (
              <div key={i} className="flex items-center gap-3"><span className="text-lg font-bold text-primary-500">#{i + 1}</span><div className="flex-1"><p className="text-sm font-medium">{p.name}</p><p className="text-xs text-[rgb(var(--muted-foreground))]">{p.sales.toLocaleString()} units</p></div><span className="text-sm font-semibold">${p.revenue.toLocaleString()}</span></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}