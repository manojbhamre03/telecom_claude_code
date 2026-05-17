import { Router } from 'express';
import { CartController } from '../controller/cartController';
import { validateBody } from '../middleware/validateBody';
import { createCartSchema, addItemSchema } from '../schemaValidation/cartSchemas';

export function buildCartRouter(controller: CartController): Router {
  const router = Router();

  router.post('/', validateBody(createCartSchema), controller.createCart);
  router.get('/:cartId', controller.getCart);
  router.post('/:cartId/items', validateBody(addItemSchema), controller.addItem);
  router.delete('/:cartId/items/:itemId', controller.removeItem);
  router.delete('/:cartId', controller.deleteCart);

  return router;
}
