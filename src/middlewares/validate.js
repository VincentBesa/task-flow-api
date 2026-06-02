import { AppError, ERROR_CODES } from '../utils/errors.js';

export const validate = (schema, property = 'body') => (req, res, next) => {
  const { error, value } = schema.validate(req[property], {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const message = error.details.map((detail) => detail.message).join(', ');
    return next(new AppError(ERROR_CODES.VALIDATION_ERROR, message, 400));
  }

  req[property] = value;
  return next();
};
