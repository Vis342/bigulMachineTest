const { validationResult } = require('express-validator');
const ApiError = require('../helpers/apiError');

const validate = (validators) => async (req, res, next) => {
  await Promise.all(validators.map((validator) => validator.run(req)));

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ApiError(422, 'Validation failed', { details: errors.array() }));
  }

  return next();
};

module.exports = validate;
