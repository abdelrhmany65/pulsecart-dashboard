import { Product, Order, Customer, Review, InventoryItem, Notification, AnalyticsData } from "@/types";

export const products: Product[] = [
  {
    "id": "PRD-001",
    "name": "Wireless Noise-Cancelling Headphones",
    "sku": "SKU-AUD-001",
    "category": "Audio",
    "price": 299.99,
    "stock": 145,
    "reorderLevel": 30,
    "rating": 4.8,
    "sales": 2340,
    "status": "Active",
    "featured": true,
    "imageUrl": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    "description": "Premium ANC headphones with 30h battery."
  },
  {
    "id": "PRD-002",
    "name": "Slim Fit Cotton T-Shirt",
    "sku": "SKU-CLT-002",
    "category": "Clothing",
    "price": 34.99,
    "stock": 320,
    "reorderLevel": 50,
    "rating": 4.3,
    "sales": 15890,
    "status": "Active",
    "featured": true,
    "imageUrl": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    "description": "Classic cotton tee in 12 colors."
  },
  {
    "id": "PRD-003",
    "name": "Ergonomic Office Chair",
    "sku": "SKU-FRN-003",
    "category": "Furniture",
    "price": 449,
    "stock": 42,
    "reorderLevel": 15,
    "rating": 4.6,
    "sales": 890,
    "status": "Active",
    "featured": false,
    "imageUrl": "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop",
    "description": "Adjustable chair with lumbar support."
  },
  {
    "id": "PRD-004",
    "name": "Stainless Steel Water Bottle",
    "sku": "SKU-SPT-004",
    "category": "Sports",
    "price": 28,
    "stock": 560,
    "reorderLevel": 100,
    "rating": 4.5,
    "sales": 6720,
    "status": "Active",
    "featured": true,
    "imageUrl": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
    "description": "Vacuum insulated bottle."
  },
  {
    "id": "PRD-005",
    "name": "Mechanical RGB Keyboard",
    "sku": "SKU-ACC-005",
    "category": "Accessories",
    "price": 129.99,
    "stock": 78,
    "reorderLevel": 25,
    "rating": 4.7,
    "sales": 3450,
    "status": "Active",
    "featured": false,
    "imageUrl": "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&h=400&fit=crop",
    "description": "Cherry MX switches."
  },
  {
    "id": "PRD-006",
    "name": "Organic Green Tea Set",
    "sku": "SKU-FOD-006",
    "category": "Food & Drink",
    "price": 45,
    "stock": 95,
    "reorderLevel": 40,
    "rating": 4.2,
    "sales": 2100,
    "status": "Active",
    "featured": false,
    "imageUrl": "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop",
    "description": "6 varieties of green tea."
  },
  {
    "id": "PRD-007",
    "name": "Leather Messenger Bag",
    "sku": "SKU-ACC-007",
    "category": "Accessories",
    "price": 189,
    "stock": 15,
    "reorderLevel": 10,
    "rating": 4.9,
    "sales": 1560,
    "status": "Active",
    "featured": true,
    "imageUrl": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop",
    "description": "Handcrafted leather bag."
  },
  {
    "id": "PRD-008",
    "name": "Smart Watch Pro X",
    "sku": "SKU-ELC-008",
    "category": "Electronics",
    "price": 399.99,
    "stock": 3,
    "reorderLevel": 20,
    "rating": 4.6,
    "sales": 4320,
    "status": "Active",
    "featured": false,
    "imageUrl": "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400&h=400&fit=crop",
    "description": "ECG and blood O2."
  },
  {
    "id": "PRD-009",
    "name": "Plant-Based Protein Powder",
    "sku": "SKU-HLT-009",
    "category": "Health",
    "price": 59.99,
    "stock": 210,
    "reorderLevel": 50,
    "rating": 4.4,
    "sales": 5670,
    "status": "Active",
    "featured": false,
    "imageUrl": "https://images.unsplash.com/photo-1593095948071-476b5a1b6ad6?w=400&h=400&fit=crop",
    "description": "Plant-based protein blend."
  },
  {
    "id": "PRD-010",
    "name": "Ceramic Pour-Over Set",
    "sku": "SKU-HME-010",
    "category": "Home",
    "price": 42.5,
    "stock": 88,
    "reorderLevel": 25,
    "rating": 4.3,
    "sales": 1890,
    "status": "Active",
    "featured": false,
    "imageUrl": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop",
    "description": "Ceramic pour-over dripper."
  },
  {
    "id": "PRD-011",
    "name": "Yoga Mat Premium 6mm",
    "sku": "SKU-SPT-011",
    "category": "Sports",
    "price": 68,
    "stock": 0,
    "reorderLevel": 30,
    "rating": 4.7,
    "sales": 4780,
    "status": "Active",
    "featured": false,
    "imageUrl": "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop",
    "description": "Non-slip TPE mat."
  },
  {
    "id": "PRD-012",
    "name": "LED Desk Lamp with Charger",
    "sku": "SKU-FRN-012",
    "category": "Furniture",
    "price": 79.99,
    "stock": 5,
    "reorderLevel": 15,
    "rating": 4.5,
    "sales": 2340,
    "status": "Active",
    "featured": true,
    "imageUrl": "https://images.unsplash.com/photo-1507703920964-6a8b2bbd6207?w=400&h=400&fit=crop",
    "description": "5 color modes, Qi charger."
  }
];

export const orders: Order[] = [
  {
    "id": "ORD-10384",
    "customerId": "CUS-001",
    "customerName": "Emma Thompson",
    "customerAvatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    "items": [
      {
        "productId": "PRD-001",
        "productName": "Wireless Noise-Cancelling Headphones",
        "quantity": 1,
        "price": 299.99
      }
    ],
    "productCount": 1,
    "total": 299.99,
    "paymentStatus": "Paid",
    "orderStatus": "Delivered",
    "orderDate": "2026-07-28",
    "shippingMethod": "Express",
    "timeline": [
      {
        "status": "Delivered",
        "date": "2026-07-31",
        "description": "Order update"
      }
    ]
  },
  {
    "id": "ORD-10385",
    "customerId": "CUS-002",
    "customerName": "James Wilson",
    "customerAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    "items": [
      {
        "productId": "PRD-002",
        "productName": "Slim Fit Cotton T-Shirt",
        "quantity": 2,
        "price": 34.99
      }
    ],
    "productCount": 2,
    "total": 69.98,
    "paymentStatus": "Pending",
    "orderStatus": "Processing",
    "orderDate": "2026-08-01",
    "shippingMethod": "Standard",
    "timeline": [
      {
        "status": "Processing",
        "date": "2026-08-01",
        "description": "Order update"
      }
    ]
  },
  {
    "id": "ORD-10386",
    "customerId": "CUS-003",
    "customerName": "Sofia Rodriguez",
    "customerAvatar": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    "items": [
      {
        "productId": "PRD-003",
        "productName": "Ergonomic Office Chair",
        "quantity": 3,
        "price": 449
      }
    ],
    "productCount": 3,
    "total": 1347,
    "paymentStatus": "Paid",
    "orderStatus": "Shipped",
    "orderDate": "2026-07-30",
    "shippingMethod": "Overnight",
    "timeline": [
      {
        "status": "Shipped",
        "date": "2026-07-30",
        "description": "Order update"
      }
    ]
  },
  {
    "id": "ORD-10387",
    "customerId": "CUS-004",
    "customerName": "Alex Chen",
    "customerAvatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    "items": [
      {
        "productId": "PRD-004",
        "productName": "Stainless Steel Water Bottle",
        "quantity": 1,
        "price": 28
      }
    ],
    "productCount": 1,
    "total": 28,
    "paymentStatus": "Paid",
    "orderStatus": "Delivered",
    "orderDate": "2026-07-25",
    "shippingMethod": "Express",
    "timeline": [
      {
        "status": "Delivered",
        "date": "2026-07-28",
        "description": "Order update"
      }
    ]
  },
  {
    "id": "ORD-10388",
    "customerId": "CUS-005",
    "customerName": "Olivia Brown",
    "customerAvatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    "items": [
      {
        "productId": "PRD-005",
        "productName": "Mechanical RGB Keyboard",
        "quantity": 2,
        "price": 129.99
      }
    ],
    "productCount": 2,
    "total": 259.98,
    "paymentStatus": "Paid",
    "orderStatus": "Cancelled",
    "orderDate": "2026-07-22",
    "shippingMethod": "Standard",
    "timeline": [
      {
        "status": "Cancelled",
        "date": "2026-07-23",
        "description": "Order update"
      }
    ]
  },
  {
    "id": "ORD-10389",
    "customerId": "CUS-006",
    "customerName": "Daniel Kim",
    "customerAvatar": "https://images.unsplash.com/photo-1472099645785-5658abfd2b9f?w=100&h=100&fit=crop",
    "items": [
      {
        "productId": "PRD-006",
        "productName": "Organic Green Tea Set",
        "quantity": 3,
        "price": 45
      }
    ],
    "productCount": 3,
    "total": 135,
    "paymentStatus": "Paid",
    "orderStatus": "Processing",
    "orderDate": "2026-08-02",
    "shippingMethod": "Standard",
    "timeline": [
      {
        "status": "Processing",
        "date": "2026-08-02",
        "description": "Order update"
      }
    ]
  },
  {
    "id": "ORD-103810",
    "customerId": "CUS-007",
    "customerName": "Mia Johnson",
    "customerAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    "items": [
      {
        "productId": "PRD-007",
        "productName": "Leather Messenger Bag",
        "quantity": 1,
        "price": 189
      }
    ],
    "productCount": 1,
    "total": 189,
    "paymentStatus": "Paid",
    "orderStatus": "Shipped",
    "orderDate": "2026-08-01",
    "shippingMethod": "Express",
    "timeline": [
      {
        "status": "Shipped",
        "date": "2026-08-02",
        "description": "Order update"
      }
    ]
  },
  {
    "id": "ORD-103811",
    "customerId": "CUS-008",
    "customerName": "Lucas Martin",
    "customerAvatar": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop",
    "items": [
      {
        "productId": "PRD-008",
        "productName": "Smart Watch Pro X",
        "quantity": 2,
        "price": 399.99
      }
    ],
    "productCount": 2,
    "total": 799.98,
    "paymentStatus": "Paid",
    "orderStatus": "Returned",
    "orderDate": "2026-07-20",
    "shippingMethod": "Standard",
    "timeline": [
      {
        "status": "Returned",
        "date": "2026-07-28",
        "description": "Order update"
      }
    ]
  },
  {
    "id": "ORD-103812",
    "customerId": "CUS-009",
    "customerName": "Isabella Garcia",
    "customerAvatar": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
    "items": [
      {
        "productId": "PRD-009",
        "productName": "Plant-Based Protein Powder",
        "quantity": 3,
        "price": 59.99
      }
    ],
    "productCount": 3,
    "total": 179.97,
    "paymentStatus": "Refunded",
    "orderStatus": "Returned",
    "orderDate": "2026-07-15",
    "shippingMethod": "Express",
    "timeline": [
      {
        "status": "Returned",
        "date": "2026-07-25",
        "description": "Order update"
      }
    ]
  },
  {
    "id": "ORD-103813",
    "customerId": "CUS-010",
    "customerName": "Ethan Taylor",
    "customerAvatar": "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop",
    "items": [
      {
        "productId": "PRD-010",
        "productName": "Ceramic Pour-Over Set",
        "quantity": 1,
        "price": 42.5
      }
    ],
    "productCount": 1,
    "total": 42.5,
    "paymentStatus": "Paid",
    "orderStatus": "Processing",
    "orderDate": "2026-08-02",
    "shippingMethod": "Standard",
    "timeline": [
      {
        "status": "Processing",
        "date": "2026-08-02",
        "description": "Order update"
      }
    ]
  },
  {
    "id": "ORD-103814",
    "customerId": "CUS-011",
    "customerName": "Ava Williams",
    "customerAvatar": "https://images.unsplash.com/photo-1531746020798-e6953c6e6971?w=100&h=100&fit=crop",
    "items": [
      {
        "productId": "PRD-011",
        "productName": "Yoga Mat Premium 6mm",
        "quantity": 2,
        "price": 68
      }
    ],
    "productCount": 2,
    "total": 136,
    "paymentStatus": "Paid",
    "orderStatus": "Delivered",
    "orderDate": "2026-07-27",
    "shippingMethod": "Standard",
    "timeline": [
      {
        "status": "Delivered",
        "date": "2026-07-31",
        "description": "Order update"
      }
    ]
  },
  {
    "id": "ORD-103815",
    "customerId": "CUS-012",
    "customerName": "Noah Anderson",
    "customerAvatar": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop",
    "items": [
      {
        "productId": "PRD-012",
        "productName": "LED Desk Lamp with Charger",
        "quantity": 3,
        "price": 79.99
      }
    ],
    "productCount": 3,
    "total": 239.97,
    "paymentStatus": "Pending",
    "orderStatus": "Processing",
    "orderDate": "2026-08-02",
    "shippingMethod": "Express",
    "timeline": [
      {
        "status": "Processing",
        "date": "2026-08-02",
        "description": "Order update"
      }
    ]
  }
];

export const customers: Customer[] = [
  {
    "id": "CUS-001",
    "name": "Emma Thompson",
    "email": "emma.t@example.com",
    "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    "ordersCount": 34,
    "totalSpent": 4850,
    "segment": "VIP",
    "lastOrder": "2026-07-28",
    "status": "Active",
    "lifetimeValue": 4850,
    "averageOrderValue": 142.65,
    "favoriteCategory": "Electronics"
  },
  {
    "id": "CUS-002",
    "name": "James Wilson",
    "email": "james.w@example.com",
    "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    "ordersCount": 12,
    "totalSpent": 1200,
    "segment": "Returning",
    "lastOrder": "2026-08-01",
    "status": "Active",
    "lifetimeValue": 1200,
    "averageOrderValue": 100,
    "favoriteCategory": "Sports"
  },
  {
    "id": "CUS-003",
    "name": "Sofia Rodriguez",
    "email": "sofia.r@example.com",
    "avatar": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    "ordersCount": 8,
    "totalSpent": 980,
    "segment": "Returning",
    "lastOrder": "2026-07-30",
    "status": "Active",
    "lifetimeValue": 980,
    "averageOrderValue": 122.5,
    "favoriteCategory": "Accessories"
  },
  {
    "id": "CUS-004",
    "name": "Alex Chen",
    "email": "alex.c@example.com",
    "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    "ordersCount": 56,
    "totalSpent": 12400,
    "segment": "VIP",
    "lastOrder": "2026-07-25",
    "status": "Active",
    "lifetimeValue": 12400,
    "averageOrderValue": 221.43,
    "favoriteCategory": "Electronics"
  },
  {
    "id": "CUS-005",
    "name": "Olivia Brown",
    "email": "olivia.b@example.com",
    "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    "ordersCount": 3,
    "totalSpent": 230,
    "segment": "New",
    "lastOrder": "2026-07-22",
    "status": "Active",
    "lifetimeValue": 230,
    "averageOrderValue": 76.67,
    "favoriteCategory": "Clothing"
  },
  {
    "id": "CUS-006",
    "name": "Daniel Kim",
    "email": "daniel.k@example.com",
    "avatar": "https://images.unsplash.com/photo-1472099645785-5658abfd2b9f?w=100&h=100&fit=crop",
    "ordersCount": 21,
    "totalSpent": 3200,
    "segment": "Returning",
    "lastOrder": "2026-08-02",
    "status": "Active",
    "lifetimeValue": 3200,
    "averageOrderValue": 152.38,
    "favoriteCategory": "Furniture"
  },
  {
    "id": "CUS-007",
    "name": "Mia Johnson",
    "email": "mia.j@example.com",
    "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    "ordersCount": 15,
    "totalSpent": 2100,
    "segment": "Returning",
    "lastOrder": "2026-08-01",
    "status": "Active",
    "lifetimeValue": 2100,
    "averageOrderValue": 140,
    "favoriteCategory": "Health"
  },
  {
    "id": "CUS-008",
    "name": "Lucas Martin",
    "email": "lucas.m@example.com",
    "avatar": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop",
    "ordersCount": 5,
    "totalSpent": 340,
    "segment": "At Risk",
    "lastOrder": "2026-07-20",
    "status": "Inactive",
    "lifetimeValue": 340,
    "averageOrderValue": 68,
    "favoriteCategory": "Furniture"
  },
  {
    "id": "CUS-009",
    "name": "Isabella Garcia",
    "email": "isabella.g@example.com",
    "avatar": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
    "ordersCount": 28,
    "totalSpent": 5800,
    "segment": "VIP",
    "lastOrder": "2026-07-15",
    "status": "Active",
    "lifetimeValue": 5800,
    "averageOrderValue": 207.14,
    "favoriteCategory": "Electronics"
  },
  {
    "id": "CUS-010",
    "name": "Ethan Taylor",
    "email": "ethan.t@example.com",
    "avatar": "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop",
    "ordersCount": 1,
    "totalSpent": 88,
    "segment": "New",
    "lastOrder": "2026-08-02",
    "status": "Active",
    "lifetimeValue": 88,
    "averageOrderValue": 88,
    "favoriteCategory": "Home"
  },
  {
    "id": "CUS-011",
    "name": "Ava Williams",
    "email": "ava.w@example.com",
    "avatar": "https://images.unsplash.com/photo-1531746020798-e6953c6e6971?w=100&h=100&fit=crop",
    "ordersCount": 19,
    "totalSpent": 2600,
    "segment": "Returning",
    "lastOrder": "2026-07-27",
    "status": "Active",
    "lifetimeValue": 2600,
    "averageOrderValue": 136.84,
    "favoriteCategory": "Clothing"
  },
  {
    "id": "CUS-012",
    "name": "Noah Anderson",
    "email": "noah.a@example.com",
    "avatar": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop",
    "ordersCount": 2,
    "totalSpent": 550,
    "segment": "New",
    "lastOrder": "2026-08-02",
    "status": "Active",
    "lifetimeValue": 550,
    "averageOrderValue": 275,
    "favoriteCategory": "Electronics"
  },
  {
    "id": "CUS-013",
    "name": "Emma Thompson",
    "email": "emma.t@example.com",
    "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    "ordersCount": 7,
    "totalSpent": 870,
    "segment": "Returning",
    "lastOrder": "2026-07-29",
    "status": "Active",
    "lifetimeValue": 870,
    "averageOrderValue": 124.29,
    "favoriteCategory": "Food & Drink"
  },
  {
    "id": "CUS-014",
    "name": "James Wilson",
    "email": "james.w@example.com",
    "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    "ordersCount": 3,
    "totalSpent": 190,
    "segment": "At Risk",
    "lastOrder": "2026-06-15",
    "status": "Inactive",
    "lifetimeValue": 190,
    "averageOrderValue": 63.33,
    "favoriteCategory": "Sports"
  }
];

export const inventory: InventoryItem[] = [
  {
    "productId": "PRD-001",
    "productName": "Wireless Noise-Cancelling Headphones",
    "sku": "SKU-AUD-001",
    "category": "Audio",
    "currentStock": 145,
    "reorderLevel": 30,
    "stockStatus": "In Stock",
    "inventoryValue": 43498.55,
    "price": 299.99
  },
  {
    "productId": "PRD-002",
    "productName": "Slim Fit Cotton T-Shirt",
    "sku": "SKU-CLT-002",
    "category": "Clothing",
    "currentStock": 320,
    "reorderLevel": 50,
    "stockStatus": "In Stock",
    "inventoryValue": 11196.800000000001,
    "price": 34.99
  },
  {
    "productId": "PRD-003",
    "productName": "Ergonomic Office Chair",
    "sku": "SKU-FRN-003",
    "category": "Furniture",
    "currentStock": 42,
    "reorderLevel": 15,
    "stockStatus": "In Stock",
    "inventoryValue": 18858,
    "price": 449
  },
  {
    "productId": "PRD-004",
    "productName": "Stainless Steel Water Bottle",
    "sku": "SKU-SPT-004",
    "category": "Sports",
    "currentStock": 560,
    "reorderLevel": 100,
    "stockStatus": "In Stock",
    "inventoryValue": 15680,
    "price": 28
  },
  {
    "productId": "PRD-005",
    "productName": "Mechanical RGB Keyboard",
    "sku": "SKU-ACC-005",
    "category": "Accessories",
    "currentStock": 78,
    "reorderLevel": 25,
    "stockStatus": "In Stock",
    "inventoryValue": 10139.220000000001,
    "price": 129.99
  },
  {
    "productId": "PRD-006",
    "productName": "Organic Green Tea Set",
    "sku": "SKU-FOD-006",
    "category": "Food & Drink",
    "currentStock": 95,
    "reorderLevel": 40,
    "stockStatus": "In Stock",
    "inventoryValue": 4275,
    "price": 45
  },
  {
    "productId": "PRD-007",
    "productName": "Leather Messenger Bag",
    "sku": "SKU-ACC-007",
    "category": "Accessories",
    "currentStock": 15,
    "reorderLevel": 10,
    "stockStatus": "In Stock",
    "inventoryValue": 2835,
    "price": 189
  },
  {
    "productId": "PRD-008",
    "productName": "Smart Watch Pro X",
    "sku": "SKU-ELC-008",
    "category": "Electronics",
    "currentStock": 3,
    "reorderLevel": 20,
    "stockStatus": "Low Stock",
    "inventoryValue": 1199.97,
    "price": 399.99
  },
  {
    "productId": "PRD-009",
    "productName": "Plant-Based Protein Powder",
    "sku": "SKU-HLT-009",
    "category": "Health",
    "currentStock": 210,
    "reorderLevel": 50,
    "stockStatus": "In Stock",
    "inventoryValue": 12597.9,
    "price": 59.99
  },
  {
    "productId": "PRD-010",
    "productName": "Ceramic Pour-Over Set",
    "sku": "SKU-HME-010",
    "category": "Home",
    "currentStock": 88,
    "reorderLevel": 25,
    "stockStatus": "In Stock",
    "inventoryValue": 3740,
    "price": 42.5
  },
  {
    "productId": "PRD-011",
    "productName": "Yoga Mat Premium 6mm",
    "sku": "SKU-SPT-011",
    "category": "Sports",
    "currentStock": 0,
    "reorderLevel": 30,
    "stockStatus": "Out of Stock",
    "inventoryValue": 0,
    "price": 68
  },
  {
    "productId": "PRD-012",
    "productName": "LED Desk Lamp with Charger",
    "sku": "SKU-FRN-012",
    "category": "Furniture",
    "currentStock": 5,
    "reorderLevel": 15,
    "stockStatus": "Low Stock",
    "inventoryValue": 399.95,
    "price": 79.99
  }
];

export const reviews: Review[] = [
  {
    "id": "REV-001",
    "customerName": "Emma Thompson",
    "customerAvatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    "productName": "Wireless Headphones",
    "rating": 5,
    "excerpt": "Absolutely love these! Noise cancellation is incredible.",
    "date": "2026-07-30",
    "status": "Published"
  },
  {
    "id": "REV-002",
    "customerName": "James Wilson",
    "customerAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    "productName": "Yoga Mat Premium",
    "rating": 5,
    "excerpt": "Best yoga mat ever. Amazing grip.",
    "date": "2026-08-01",
    "status": "Published"
  },
  {
    "id": "REV-003",
    "customerName": "Sofia Rodriguez",
    "customerAvatar": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    "productName": "Leather Messenger Bag",
    "rating": 5,
    "excerpt": "Outstanding leather quality.",
    "date": "2026-07-31",
    "status": "Published"
  },
  {
    "id": "REV-004",
    "customerName": "Alex Chen",
    "customerAvatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    "productName": "Mechanical Keyboard",
    "rating": 4,
    "excerpt": "Great keyboard. Switches feel fantastic.",
    "date": "2026-07-29",
    "status": "Published"
  },
  {
    "id": "REV-005",
    "customerName": "Olivia Brown",
    "customerAvatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    "productName": "Cotton T-Shirt",
    "rating": 4,
    "excerpt": "Good fit and comfortable.",
    "date": "2026-07-25",
    "status": "Pending"
  },
  {
    "id": "REV-006",
    "customerName": "Daniel Kim",
    "customerAvatar": "https://images.unsplash.com/photo-1472099645785-5658abfd2b9f?w=100&h=100&fit=crop",
    "productName": "Ergonomic Chair",
    "rating": 5,
    "excerpt": "My back pain is gone!",
    "date": "2026-08-02",
    "status": "Published"
  },
  {
    "id": "REV-007",
    "customerName": "Mia Johnson",
    "customerAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    "productName": "Protein Powder",
    "rating": 3,
    "excerpt": "Decent flavor but slight aftertaste.",
    "date": "2026-08-01",
    "status": "Flagged"
  },
  {
    "id": "REV-008",
    "customerName": "Lucas Martin",
    "customerAvatar": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop",
    "productName": "LED Desk Lamp",
    "rating": 4,
    "excerpt": "Sleek design and charger works great.",
    "date": "2026-07-22",
    "status": "Published"
  },
  {
    "id": "REV-009",
    "customerName": "Isabella Garcia",
    "customerAvatar": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
    "productName": "Smart Watch Pro X",
    "rating": 4,
    "excerpt": "Beautiful display, good fitness tracking.",
    "date": "2026-07-20",
    "status": "Published"
  },
  {
    "id": "REV-010",
    "customerName": "Ethan Taylor",
    "customerAvatar": "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop",
    "productName": "Ceramic Pour-Over Set",
    "rating": 5,
    "excerpt": "Makes the smoothest coffee!",
    "date": "2026-08-02",
    "status": "Pending"
  },
  {
    "id": "REV-011",
    "customerName": "Noah Anderson",
    "customerAvatar": "https://images.unsplash.com/photo-1531746020798-e6953c6e6971?w=100&h=100&fit=crop",
    "productName": "Smart Watch Pro X",
    "rating": 2,
    "excerpt": "Screen scratched easily.",
    "date": "2026-08-01",
    "status": "Flagged"
  },
  {
    "id": "REV-012",
    "customerName": "Ava Williams",
    "customerAvatar": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop",
    "productName": "Leather Messenger Bag",
    "rating": 5,
    "excerpt": "Gorgeous bag!",
    "date": "2026-07-28",
    "status": "Published"
  }
];

export const analytics: AnalyticsData = {
  "revenueTrend": [
    {
      "month": "Jan",
      "revenue": 28500,
      "orders": 245
    },
    {
      "month": "Feb",
      "revenue": 31200,
      "orders": 278
    },
    {
      "month": "Mar",
      "revenue": 29800,
      "orders": 256
    },
    {
      "month": "Apr",
      "revenue": 34500,
      "orders": 310
    },
    {
      "month": "May",
      "revenue": 32100,
      "orders": 289
    },
    {
      "month": "Jun",
      "revenue": 37800,
      "orders": 342
    },
    {
      "month": "Jul",
      "revenue": 42100,
      "orders": 380
    },
    {
      "month": "Aug",
      "revenue": 38500,
      "orders": 345
    }
  ],
  "ordersByStatus": [
    {
      "name": "Delivered",
      "value": 65
    },
    {
      "name": "Processing",
      "value": 18
    },
    {
      "name": "Shipped",
      "value": 10
    },
    {
      "name": "Cancelled",
      "value": 4
    },
    {
      "name": "Returned",
      "value": 3
    }
  ],
  "revenueByCategory": [
    {
      "name": "Electronics",
      "value": 18500
    },
    {
      "name": "Clothing",
      "value": 12300
    },
    {
      "name": "Accessories",
      "value": 9800
    },
    {
      "name": "Furniture",
      "value": 7600
    },
    {
      "name": "Sports",
      "value": 5400
    },
    {
      "name": "Health",
      "value": 4200
    },
    {
      "name": "Home",
      "value": 3200
    },
    {
      "name": "Food & Drink",
      "value": 2800
    },
    {
      "name": "Audio",
      "value": 2400
    }
  ],
  "conversionFunnel": [
    {
      "stage": "Visitors",
      "value": 48500
    },
    {
      "stage": "Product Views",
      "value": 18200
    },
    {
      "stage": "Add to Cart",
      "value": 4200
    },
    {
      "stage": "Checkout",
      "value": 2100
    },
    {
      "stage": "Purchases",
      "value": 380
    }
  ],
  "customerRetention": [
    {
      "month": "Jan",
      "new": 180,
      "returning": 120
    },
    {
      "month": "Feb",
      "new": 210,
      "returning": 145
    },
    {
      "month": "Mar",
      "new": 195,
      "returning": 160
    },
    {
      "month": "Apr",
      "new": 240,
      "returning": 180
    },
    {
      "month": "May",
      "new": 220,
      "returning": 200
    },
    {
      "month": "Jun",
      "new": 260,
      "returning": 230
    },
    {
      "month": "Jul",
      "new": 280,
      "returning": 255
    },
    {
      "month": "Aug",
      "new": 250,
      "returning": 270
    }
  ],
  "trafficSources": [
    {
      "source": "Organic Search",
      "visitors": 14500,
      "percentage": 35
    },
    {
      "source": "Social Media",
      "visitors": 11000,
      "percentage": 27
    },
    {
      "source": "Direct",
      "visitors": 8200,
      "percentage": 20
    },
    {
      "source": "Email",
      "visitors": 4500,
      "percentage": 11
    },
    {
      "source": "Referral",
      "visitors": 2800,
      "percentage": 7
    }
  ],
  "salesByDevice": [
    {
      "device": "Mobile",
      "value": 48
    },
    {
      "device": "Desktop",
      "value": 37
    },
    {
      "device": "Tablet",
      "value": 15
    }
  ],
  "salesByCountry": [
    {
      "country": "United States",
      "value": 42000,
      "flag": "US"
    },
    {
      "country": "United Kingdom",
      "value": 12500,
      "flag": "UK"
    },
    {
      "country": "Canada",
      "value": 8900,
      "flag": "CA"
    },
    {
      "country": "Germany",
      "value": 7200,
      "flag": "DE"
    },
    {
      "country": "Australia",
      "value": 5800,
      "flag": "AU"
    },
    {
      "country": "France",
      "value": 4500,
      "flag": "FR"
    },
    {
      "country": "Japan",
      "value": 3800,
      "flag": "JP"
    },
    {
      "country": "Brazil",
      "value": 2900,
      "flag": "BR"
    }
  ],
  "topProducts": [
    {
      "name": "Slim Fit Cotton T-Shirt",
      "sales": 15890,
      "revenue": 556001
    },
    {
      "name": "Stainless Steel Water Bottle",
      "sales": 6720,
      "revenue": 188160
    },
    {
      "name": "Plant-Based Protein Powder",
      "sales": 5670,
      "revenue": 340133
    },
    {
      "name": "Yoga Mat Premium 6mm",
      "sales": 4780,
      "revenue": 325040
    },
    {
      "name": "Smart Watch Pro X",
      "sales": 4320,
      "revenue": 1727956
    }
  ]
};

export const notifications: Notification[] = [
  {
    "id": "N-001",
    "title": "New Order Received",
    "description": "Order #ORD-10393 for $87.50",
    "time": "5m ago",
    "read": false,
    "type": "order"
  },
  {
    "id": "N-002",
    "title": "Low Stock Alert",
    "description": "Smart Watch Pro X has only 3 units left",
    "time": "1h ago",
    "read": false,
    "type": "stock"
  },
  {
    "id": "N-003",
    "title": "New Customer Review",
    "description": "Daniel Kim reviewed Ergonomic Chair",
    "time": "2h ago",
    "read": false,
    "type": "review"
  },
  {
    "id": "N-004",
    "title": "Order Returned",
    "description": "Order #ORD-10392 has been returned",
    "time": "1d ago",
    "read": true,
    "type": "order"
  },
  {
    "id": "N-005",
    "title": "Daily Report Ready",
    "description": "August 2 sales report available",
    "time": "3h ago",
    "read": true,
    "type": "report"
  }
];

export const defaultSettings = {
  "store": {
    "name": "PulseCart Store",
    "supportEmail": "support@pulsecart.com",
    "currency": "USD",
    "timezone": "America/New_York"
  },
  "notifications": {
    "newOrders": true,
    "lowStock": true,
    "customerReviews": true,
    "dailyReport": false
  },
  "appearance": {
    "theme": "system",
    "compactSidebar": false
  },
  "shipping": {
    "freeShippingThreshold": 75,
    "defaultDeliveryFee": 5.99,
    "estimatedDeliveryDays": "3-5"
  }
};
