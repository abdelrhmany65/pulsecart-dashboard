export interface Product {
  id: string; name: string; sku: string; category: string; price: number;
  stock: number; reorderLevel: number; rating: number; sales: number;
  status: "Active" | "Draft" | "Archived"; featured: boolean; imageUrl: string; description: string;
}
export interface OrderItem { productId: string; productName: string; quantity: number; price: number; }
export interface TimelineEvent { status: string; date: string; description: string; }
export interface Order {
  id: string; customerId: string; customerName: string; customerAvatar: string;
  items: OrderItem[]; productCount: number; total: number;
  paymentStatus: "Paid" | "Pending" | "Refunded";
  orderStatus: "Processing" | "Shipped" | "Delivered" | "Cancelled" | "Returned";
  orderDate: string; shippingMethod: "Standard" | "Express" | "Overnight"; timeline: TimelineEvent[];
}
export interface Customer {
  id: string; name: string; email: string; avatar: string; ordersCount: number;
  totalSpent: number; segment: "New" | "Returning" | "VIP" | "At Risk";
  lastOrder: string; status: "Active" | "Inactive";
  lifetimeValue: number; averageOrderValue: number; favoriteCategory: string;
}
export interface InventoryItem {
  productId: string; productName: string; sku: string; category: string;
  currentStock: number; reorderLevel: number;
  stockStatus: "In Stock" | "Low Stock" | "Out of Stock";
  inventoryValue: number; price: number;
}
export interface Review {
  id: string; customerName: string; customerAvatar: string; productName: string;
  rating: number; excerpt: string; date: string; status: "Published" | "Pending" | "Flagged";
}
export interface AnalyticsData {
  revenueTrend: { month: string; revenue: number; orders: number }[];
  ordersByStatus: { name: string; value: number }[];
  revenueByCategory: { name: string; value: number }[];
  conversionFunnel: { stage: string; value: number }[];
  customerRetention: { month: string; new: number; returning: number }[];
  trafficSources: { source: string; visitors: number; percentage: number }[];
  salesByDevice: { device: string; value: number }[];
  salesByCountry: { country: string; value: number; flag: string }[];
  topProducts: { name: string; sales: number; revenue: number }[];
}
export interface Notification {
  id: string; title: string; description: string; time: string; read: boolean;
  type: "order" | "stock" | "review" | "report";
}
export interface SettingsData {
  store: { name: string; supportEmail: string; currency: string; timezone: string };
  notifications: { newOrders: boolean; lowStock: boolean; customerReviews: boolean; dailyReport: boolean };
  appearance: { theme: "light" | "dark" | "system"; compactSidebar: boolean };
  shipping: { freeShippingThreshold: number; defaultDeliveryFee: number; estimatedDeliveryDays: string };
}