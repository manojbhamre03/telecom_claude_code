export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  price: number;
}

export interface Cart {
  id: string;
  accountId: string;
  items: CartItem[];
  createdAt: string;
  updatedAt: string;
}
