const otpService = require('../services/otp.service');
const { successResponse } = require('../utils/response');

class OtpController {
  async sendOtp(req, res, next) {
    try {
      const meta = { ip: req.ip, userAgent: req.get('User-Agent') };
      const result = await otpService.sendOtp(req.body.email, meta);
      return successResponse(res, result.message, {});
    } catch (error) {
      return next(error);
    }
  }

  async verifyOtp(req, res, next) {
    try {
      const result = await otpService.verifyOtp(req.body.email, req.body.otp);
      return successResponse(res, 'OTP verified successfully', result);
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = new OtpController();
