"use client";

import { useState, useRef, useEffect } from "react";
import { useTheme } from "next-themes";
import Link from "next/link";
import {
  HiOutlineMenu,
  HiOutlineSearch,
  HiOutlineBell,
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlineUser,
  HiOutlineCog,
  HiOutlineLogout,
} from "react-icons/hi";
import { notifications } from "@/data";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [localNotifs, setLocalNotifs] = useState(notifications);
  const [mounted, setMounted] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = localNotifs.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setLocalNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllAsRead = () => {
    setLocalNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const getNotifIcon = (type: string) => {
    switch (type) {
      case "order": return "📦";
      case "stock": return "⚠️";
      case "review": return "⭐";
      case "report": return "📊";
      default: return "🔔";
    }
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-[rgb(var(--background))] border-b border-[rgb(var(--border))] px-4 lg:px-6 flex items-center gap-4">
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="xl:hidden p-2 rounded-lg hover:bg-[rgb(var(--muted))] text-[rgb(var(--foreground))]"
      >
        <HiOutlineMenu className="w-6 h-6" />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-2xl">
        <div className="relative">
          <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--muted-foreground))]" />
          <input
            type="text"
            placeholder="Search products, orders, customers..."
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-[rgb(var(--muted))] border border-transparent focus:border-primary-500 focus:ring-1 focus:ring-primary-500 text-sm text-[rgb(var(--foreground))] placeholder-[rgb(var(--muted-foreground))] outline-none transition-all"
          />
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Theme toggle */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 rounded-lg hover:bg-[rgb(var(--muted))] text-[rgb(var(--muted-foreground))]"
          title="Toggle theme"
        >
          {mounted && theme === "dark" ? (
            <HiOutlineSun className="w-5 h-5" />
          ) : (
            <HiOutlineMoon className="w-5 h-5" />
          )}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-lg hover:bg-[rgb(var(--muted))] text-[rgb(var(--muted-foreground))]"
          >
            <HiOutlineBell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-destructive text-white text-xs flex items-center justify-center font-bold">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-[rgb(var(--card))] border border-[rgb(var(--border))] rounded-2xl shadow-xl overflow-hidden z-50">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[rgb(var(--border))]">
                <span className="font-semibold text-sm text-[rgb(var(--foreground))]">Notifications</span>
                <button onClick={markAllAsRead} className="text-xs text-primary-500 hover:underline">
                  Mark all as read
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {localNotifs.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => markAsRead(n.id)}
                    className={`w-full text-left px-4 py-3 flex gap-3 hover:bg-[rgb(var(--muted))] transition-colors ${
                      !n.read ? "bg-primary-500/5" : ""
                    }`}
                  >
                    <span className="text-xl">{getNotifIcon(n.type)}</span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${!n.read ? "font-semibold" : ""} text-[rgb(var(--foreground))]`}>
                        {n.title}
                      </p>
                      <p className="text-xs text-[rgb(var(--muted-foreground))] truncate">{n.description}</p>
                      <p className="text-xs text-[rgb(var(--muted-foreground))] mt-1">{n.time}</p>
                    </div>
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0 mt-1" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-[rgb(var(--muted))]"
          >
            <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white font-semibold text-sm">
              SD
            </div>
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-[rgb(var(--card))] border border-[rgb(var(--border))] rounded-xl shadow-xl overflow-hidden z-50">
              <div className="p-3 border-b border-[rgb(var(--border))]">
                <p className="text-sm font-semibold text-[rgb(var(--foreground))]">Sarah Davis</p>
                <p className="text-xs text-[rgb(var(--muted-foreground))]">sarah@pulsecart.com</p>
              </div>
              <div className="p-1">
                <Link href="/settings" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[rgb(var(--foreground))] hover:bg-[rgb(var(--muted))]">
                  <HiOutlineUser className="w-4 h-4" />
                  Profile
                </Link>
                <Link href="/settings" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[rgb(var(--foreground))] hover:bg-[rgb(var(--muted))]">
                  <HiOutlineCog className="w-4 h-4" />
                  Settings
                </Link>
                <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-destructive hover:bg-red-50 dark:hover:bg-red-950/30">
                  <HiOutlineLogout className="w-4 h-4" />
                  Log out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}