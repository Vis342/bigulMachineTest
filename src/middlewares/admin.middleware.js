const ApiError = require('../helpers/apiError');
const { ADMIN } = require('../constants/roles');

const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== ADMIN) {
    return next(new ApiError(403, 'Admin access required'));
  }

  return next();
};

module.exports = adminOnly;
