export interface Order {
  id: string;
  date: string;
  total: number;
  status: "pending" | "shipped" | "delivered" | "cancelled";
  items: {
    productId: string;
    quantity: number;
    priceAtPurchase: number;
  }[];
}

export enum UserRole {
  ADMIN = 'admin',
  MODERATOR = 'moderator',
  CUSTOMER = 'customer',
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  orders: Order[];
  wishlist: string[]; // product IDs
}
