import Joi from 'joi';

const statusValues = ['todo', 'in_progress', 'done'];
const priorityValues = ['low', 'medium', 'high'];

export const createTaskSchema = Joi.object({
  title: Joi.string().trim().min(1).max(200)
    .required()
    .messages({ 'any.required': 'title is required' }),
  description: Joi.string().trim().allow('', null).optional(),
  status: Joi.string().valid(...statusValues).default('todo'),
  priority: Joi.string().valid(...priorityValues).default('medium'),
  due_date: Joi.date().iso().allow(null).optional(),
});

export const updateTaskSchema = Joi.object({
  title: Joi.string().trim().min(1).max(200),
  description: Joi.string().trim().allow('', null),
  status: Joi.string().valid(...statusValues),
  priority: Joi.string().valid(...priorityValues),
  due_date: Joi.date().iso().allow(null),
}).min(1);

export const updateTaskStatusSchema = Joi.object({
  status: Joi.string().valid(...statusValues).required()
    .messages({ 'any.required': 'status is required' }),
});
