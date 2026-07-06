const adminService = require('../services/admin.service');
const { successResponse } = require('../utils/response');

class AdminController {
  async listOrders(req, res, next) {
    try {
      const result = await adminService.listOrders(req.query);
      return successResponse(res, 'Admin orders fetched successfully', result);
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = new AdminController();
