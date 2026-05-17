import { randomUUID } from 'crypto';
import { Cart, CartItem } from '../types/cart';
import { FakeSalesforceClient } from '../clients/salesforceClient';

export class CartNotFoundError extends Error {
  constructor(cartId: string) {
    super(`Cart ${cartId} not found`);
    this.name = 'CartNotFoundError';
  }
}

export class CartItemNotFoundError extends Error {
  constructor(itemId: string) {
    super(`Item ${itemId} not found`);
    this.name = 'CartItemNotFoundError';
  }
}

export class CartService {
  private carts = new Map<string, Cart>();

  constructor(private readonly sf: FakeSalesforceClient) {}

  createCart(accountId: string): Cart {
    this.sf.establishContext(accountId);
    this.sf.verifyAccount(accountId);

    const now = new Date().toISOString();
    const cart: Cart = {
      id: randomUUID(),
      accountId,
      items: [],
      createdAt: now,
      updatedAt: now,
    };
    this.carts.set(cart.id, cart);
    return cart;
  }

  getCart(cartId: string): Cart {
    const cart = this.carts.get(cartId);
    if (!cart) throw new CartNotFoundError(cartId);
    return cart;
  }

  addItem(cartId: string, productId: string, quantity: number, price: number): Cart {
    const cart = this.getCart(cartId);
    this.sf.verifyAccount(cart.accountId);

    const item: CartItem = {
      id: randomUUID(),
      productId,
      quantity,
      price,
    };
    cart.items.push(item);
    cart.updatedAt = new Date().toISOString();
    return cart;
  }

  removeItem(cartId: string, itemId: string): Cart {
    const cart = this.getCart(cartId);
    this.sf.verifyAccount(cart.accountId);

    const idx = cart.items.findIndex(i => i.id === itemId);
    if (idx === -1) throw new CartItemNotFoundError(itemId);

    cart.items.splice(idx, 1);
    cart.updatedAt = new Date().toISOString();
    return cart;
  }

  deleteCart(cartId: string): void {
    if (!this.carts.has(cartId)) throw new CartNotFoundError(cartId);
    this.carts.delete(cartId);
  }
}
