import Joi from 'joi';

export const registerSchema = Joi.object({
  name: Joi.string().trim().min(1).max(100)
    .required()
    .messages({ 'any.required': 'name is required' }),
  email: Joi.string().trim().email().max(150)
    .required()
    .messages({ 'any.required': 'email is required' }),
  password: Joi.string().min(8).max(128).required()
    .messages({ 'any.required': 'password is required' }),
});

export const loginSchema = Joi.object({
  email: Joi.string().trim().email().required()
    .messages({ 'any.required': 'email is required' }),
  password: Joi.string().required()
    .messages({ 'any.required': 'password is required' }),
});

export const updateProfileSchema = Joi.object({
  name: Joi.string().trim().min(1).max(100),
  email: Joi.string().trim().email().max(150),
}).min(1);

export const changePasswordSchema = Joi.object({
  current_password: Joi.string().required()
    .messages({ 'any.required': 'current_password is required' }),
  new_password: Joi.string().min(8).max(128).required()
    .messages({ 'any.required': 'new_password is required' }),
});
