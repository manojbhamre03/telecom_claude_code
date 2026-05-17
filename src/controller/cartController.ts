import { Request, Response, NextFunction } from 'express';
import { CartService } from '../services/CartService';

export class CartController {
  constructor(private readonly service: CartService) {}

  createCart = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const { accountId } = req.body as { accountId: string };
      const cart = this.service.createCart(accountId);
      res.status(201).json(cart);
    } catch (err) {
      next(err);
    }
  };

  getCart = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const cart = this.service.getCart(req.params.cartId);
      res.json(cart);
    } catch (err) {
      next(err);
    }
  };

  addItem = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const { productId, quantity, price } = req.body as {
        productId: string;
        quantity: number;
        price: number;
      };
      const cart = this.service.addItem(req.params.cartId, productId, quantity, price);
      res.json(cart);
    } catch (err) {
      next(err);
    }
  };

  removeItem = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const cart = this.service.removeItem(req.params.cartId, req.params.itemId);
      res.json(cart);
    } catch (err) {
      next(err);
    }
  };

  deleteCart = (req: Request, res: Response, next: NextFunction): void => {
    try {
      this.service.deleteCart(req.params.cartId);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  };
}
