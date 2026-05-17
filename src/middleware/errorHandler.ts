import { Request, Response, NextFunction } from 'express';
import { CartNotFoundError, CartItemNotFoundError } from '../services/CartService';
import { SalesforceContextExpiredError } from '../clients/salesforceClient';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof CartNotFoundError || err instanceof CartItemNotFoundError) {
    res.status(404).json({ error: err.message });
    return;
  }
  if (err instanceof SalesforceContextExpiredError) {
    res.status(409).json({ error: err.message });
    return;
  }
  res.status(500).json({ error: 'Internal server error' });
}
