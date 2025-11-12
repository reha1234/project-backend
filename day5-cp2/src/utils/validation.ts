import Joi from "joi";

export const productSchema = Joi.object({
  name: Joi.string().min(3).required(),
  price: Joi.number().min(0).required(),
  description: Joi.string().optional(),
});
