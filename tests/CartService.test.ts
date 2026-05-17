import {
  CartService,
  CartNotFoundError,
  CartItemNotFoundError,
} from '../src/services/CartService';
import {
  FakeSalesforceClient,
  SalesforceContextExpiredError,
} from '../src/clients/salesforceClient';

describe('CartService', () => {
  let sf: FakeSalesforceClient;
  let service: CartService;

  beforeEach(() => {
    sf = new FakeSalesforceClient();
    service = new CartService(sf);
  });

  describe('createCart', () => {
    it('returns a cart with an id, empty items, and timestamps', () => {
      const cart = service.createCart('acc-1');
      expect(cart.id).toEqual(expect.any(String));
      expect(cart.accountId).toBe('acc-1');
      expect(cart.items).toEqual([]);
      expect(cart.createdAt).toEqual(expect.any(String));
      expect(cart.updatedAt).toBe(cart.createdAt);
    });

    it('creates distinct carts for separate calls', () => {
      const a = service.createCart('acc-1');
      const b = service.createCart('acc-1');
      expect(a.id).not.toBe(b.id);
    });
  });

  describe('getCart', () => {
    it('returns the cart by id', () => {
      const created = service.createCart('acc-1');
      expect(service.getCart(created.id)).toBe(created);
    });

    it('throws CartNotFoundError for unknown id', () => {
      expect(() => service.getCart('missing')).toThrow(CartNotFoundError);
    });
  });

  describe('addItem', () => {
    it('appends an item and bumps updatedAt', async () => {
      const cart = service.createCart('acc-1');
      await new Promise(r => setTimeout(r, 5));
      const updated = service.addItem(cart.id, 'sku-1', 2, 9.99);
      expect(updated.items).toHaveLength(1);
      expect(updated.items[0]).toMatchObject({ productId: 'sku-1', quantity: 2, price: 9.99 });
      expect(updated.items[0].id).toEqual(expect.any(String));
      expect(updated.updatedAt >= updated.createdAt).toBe(true);
    });

    it('throws CartNotFoundError if cart does not exist', () => {
      expect(() => service.addItem('missing', 'sku-1', 1, 1)).toThrow(CartNotFoundError);
    });

    it('throws when Salesforce context has expired', () => {
      const cart = service.createCart('acc-1');
      jest.useFakeTimers().setSystemTime(Date.now() + 31_000);
      expect(() => service.addItem(cart.id, 'sku-1', 1, 1)).toThrow(SalesforceContextExpiredError);
      jest.useRealTimers();
    });
  });

  describe('removeItem', () => {
    it('removes a matching item', () => {
      const cart = service.createCart('acc-1');
      const withItem = service.addItem(cart.id, 'sku-1', 1, 5);
      const itemId = withItem.items[0].id;
      const after = service.removeItem(cart.id, itemId);
      expect(after.items).toHaveLength(0);
    });

    it('throws CartItemNotFoundError for unknown item', () => {
      const cart = service.createCart('acc-1');
      expect(() => service.removeItem(cart.id, 'nope')).toThrow(CartItemNotFoundError);
    });

    it('throws CartNotFoundError for unknown cart', () => {
      expect(() => service.removeItem('missing', 'whatever')).toThrow(CartNotFoundError);
    });
  });

  describe('deleteCart', () => {
    it('removes the cart', () => {
      const cart = service.createCart('acc-1');
      service.deleteCart(cart.id);
      expect(() => service.getCart(cart.id)).toThrow(CartNotFoundError);
    });

    it('throws CartNotFoundError if cart does not exist', () => {
      expect(() => service.deleteCart('missing')).toThrow(CartNotFoundError);
    });
  });
});
