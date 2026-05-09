import { Order } from "../lib/types";

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-7429',
    date: '2024-03-20',
    total: 85.00,
    status: 'delivered',
    items: [
      { productId: 'p1', quantity: 2, priceAtPurchase: 34.99 },
      { productId: 'p2', quantity: 1, priceAtPurchase: 15.02 }
    ]
  },
  {
    id: 'ORD-7428',
    date: '2024-03-19',
    total: 120.00,
    status: 'shipped',
    items: [
      { productId: 'p3', quantity: 3, priceAtPurchase: 40.00 }
    ]
  },
  {
    id: 'ORD-7427',
    date: '2024-03-18',
    total: 45.00,
    status: 'pending',
    items: [
      { productId: 'p2', quantity: 1, priceAtPurchase: 45.00 }
    ]
  },
  {
    id: 'ORD-7426',
    date: '2024-03-15',
    total: 250.00,
    status: 'delivered',
    items: [
      { productId: 'p1', quantity: 7, priceAtPurchase: 35.71 }
    ]
  },
  {
    id: 'ORD-7425',
    date: '2024-03-10',
    total: 34.99,
    status: 'cancelled',
    items: [
      { productId: 'p1', quantity: 1, priceAtPurchase: 34.99 }
    ]
  }
];
