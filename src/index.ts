import express from 'express';
import { salesforceClient } from './clients/salesforceClient';
import { CartService } from './services/CartService';
import { CartController } from './controller/cartController';
import { buildCartRouter } from './routes/cartRoutes';
import { errorHandler } from './middleware/errorHandler';

const app = express();
app.use(express.json());

const cartService = new CartService(salesforceClient);
const cartController = new CartController(cartService);

app.use('/api/cart', buildCartRouter(cartController));
app.use(errorHandler);

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => {
  console.log(`cart api listening on :${port}`);
});
