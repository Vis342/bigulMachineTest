const authService = require('../services/auth.service');
const { successResponse } = require('../utils/response');
class AuthController {
  async register(req, res, next) {
    try {
      const result = await authService.register(req.body);
      return successResponse(res, 'Registration successful', result, 201);
    } catch (error) {
      return next(error);
    }
  }

  async login(req, res, next) {
    try {
      const result = await authService.login(req.body);
      return successResponse(res, 'Login successful', result);
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = new AuthController();
