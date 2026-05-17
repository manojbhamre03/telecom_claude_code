import Joi from 'joi';

export const createCartSchema = Joi.object({
  accountId: Joi.string().trim().min(1).required(),
});

export const addItemSchema = Joi.object({
  productId: Joi.string().trim().min(1).required(),
  quantity: Joi.number().integer().min(1).required(),
  price: Joi.number().min(0).required(),
});
