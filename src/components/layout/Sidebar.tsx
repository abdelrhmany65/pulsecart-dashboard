"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiOutlineHome, HiOutlineCube, HiOutlineShoppingCart, HiOutlineUsers, HiOutlineArchive, HiOutlineStar, HiOutlineChartBar, HiOutlineCog, HiOutlineX } from "react-icons/hi";

const navItems = [
  { href: "/", label: "Overview", icon: HiOutlineHome },
  { href: "/products", label: "Products", icon: HiOutlineCube },
  { href: "/orders", label: "Orders", icon: HiOutlineShoppingCart },
  { href: "/customers", label: "Customers", icon: HiOutlineUsers },
  { href: "/inventory", label: "Inventory", icon: HiOutlineArchive },
  { href: "/reviews", label: "Reviews", icon: HiOutlineStar },
  { href: "/analytics", label: "Analytics", icon: HiOutlineChartBar },
  { href: "/settings", label: "Settings", icon: HiOutlineCog },
];

interface SidebarProps { isOpen: boolean; onClose: () => void; }

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 xl:hidden" onClick={onClose} />}
      <aside className={`fixed top-0 left-0 h-full w-72 bg-[rgb(var(--card))] border-r border-[rgb(var(--border))] z-50 sidebar-transition xl:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-[rgb(var(--border))]">
          <Link href="/" className="flex items-center gap-3" onClick={onClose}>
            <div className="w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center"><span className="text-white font-bold text-lg">P</span></div>
            <span className="font-display font-bold text-xl text-[rgb(var(--foreground))]">PulseCart</span>
          </Link>
          <button onClick={onClose} className="xl:hidden p-2 rounded-lg hover:bg-[rgb(var(--muted))] text-[rgb(var(--muted-foreground))]"><HiOutlineX className="w-5 h-5" /></button>
        </div>
        <nav className="flex-1 overflow-y-auto sidebar-scrollbar p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon; const active = isActive(item.href);
            return (
              <Link key={item.href} href={item.href} onClick={onClose}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${active ? "bg-primary-500/10 text-primary-600 dark:text-primary-400 font-semibold" : "text-[rgb(var(--muted-foreground))] hover:bg-[rgb(var(--muted))] hover:text-[rgb(var(--foreground))]"}`}>
                <Icon className={`w-5 h-5 ${active ? "text-primary-500" : ""}`} />{item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-[rgb(var(--border))]">
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-[rgb(var(--muted))]">
            <div className="w-9 h-9 rounded-full bg-primary-500 flex items-center justify-center text-white font-semibold text-sm">SD</div>
            <div className="flex-1 min-w-0"><p className="text-sm font-medium text-[rgb(var(--foreground))] truncate">Sarah Davis</p><p className="text-xs text-[rgb(var(--muted-foreground))] truncate">Store Manager</p></div>
          </div>
        </div>
      </aside>
    </>
  );
}