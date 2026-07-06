const { verifyToken } = require('../helpers/jwt.helper');
const userRepository = require('../repositories/user.repository');
const ApiError = require('../helpers/apiError');

const authenticate = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;
    if (!authorization || !authorization.startsWith('Bearer ')) {
      throw new ApiError(401, 'Authentication token missing');
    }

    const token = authorization.replace('Bearer ', '');
    const payload = verifyToken(token);
    const user = await userRepository.findById(payload.id);

    if (!user) {
      throw new ApiError(401, 'Invalid authentication token');
    }

    req.user = user;
    return next();
  } catch (error) {
    return next(new ApiError(401, 'Invalid authentication token')); 
  }
};

module.exports = authenticate;
