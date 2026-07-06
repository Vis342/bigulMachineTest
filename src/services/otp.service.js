const bcrypt = require('bcrypt');
const crypto = require('crypto');
const ApiError = require('../helpers/apiError');
const { buildOtp } = require('../helpers/otp.helper');
const otpRepository = require('../repositories/otp.repository');
const userRepository = require('../repositories/user.repository');
const emailProvider = require('../providers/nodemailer.provider');
const { generateAccessToken, generateRefreshToken } = require('../helpers/jwt.helper');
const logger = require('../config/logger');

const OTP_EXPIRE_MINUTES = Number(process.env.OTP_EXPIRE_MINUTES) || 5;
const OTP_RESEND_COOLDOWN_SECONDS = Number(process.env.OTP_RESEND_COOLDOWN_SECONDS) || 60;
const OTP_MAX_ATTEMPTS = Number(process.env.OTP_MAX_ATTEMPTS) || 5;
const OTP_MAX_REQUESTS_PER_HOUR = 5;
const OTP_REQUEST_WINDOW_MS = 60 * 60 * 1000;

class OtpService {
  async sendOtp(email, meta = {}) {
    const existingOtp = await otpRepository.findLatestByEmail(email);
    const recentCount = await otpRepository.countRecentRequests(email, OTP_REQUEST_WINDOW_MS);

    if (recentCount >= OTP_MAX_REQUESTS_PER_HOUR) {
      throw new ApiError(429, 'Please try again later');
    }

    if (existingOtp) {
      const lastRequestAge = (Date.now() - new Date(existingOtp.createdAt).getTime()) / 1000;
      if (lastRequestAge < OTP_RESEND_COOLDOWN_SECONDS) {
        throw new ApiError(429, 'Please wait before requesting another OTP');
      }

      if (existingOtp.lockedUntil && new Date(existingOtp.lockedUntil) > new Date()) {
        throw new ApiError(429, 'Too many failed attempts. Try again later');
      }
    }

    const otp = buildOtp();
    const otpHash = await bcrypt.hash(otp, 12);
    const expiresAt = new Date(Date.now() + OTP_EXPIRE_MINUTES * 60 * 1000);

    await otpRepository.invalidateActiveOtps(email);
    await otpRepository.create({ email, otpHash, expiresAt });

    await emailProvider.sendEmail({
      to: email,
      subject: 'Your One-Time Password',
      text: `Your OTP is ${otp}. It expires in ${OTP_EXPIRE_MINUTES} minutes. If you did not request this, ignore this email.`,
      html: `<div style="font-family: Arial, sans-serif; max-width:600px; margin:auto; padding:20px; border:1px solid #eee;">
        <div style="text-align:center; margin-bottom:24px;"><h2 style="color:#333;">Your secure OTP</h2></div>
        <div style="padding:20px; background:#fafafa; border-radius:8px;">
          <p style="font-size:16px; color:#333;">Use the code below to verify your email address.</p>
          <p style="font-size:28px; font-weight:700; letter-spacing:4px; text-align:center; margin:24px 0;">${otp}</p>
          <p style="color:#555;">This code expires in ${OTP_EXPIRE_MINUTES} minutes.</p>
          <p style="color:#777; font-size:14px;">If you did not request this, please ignore this email.</p>
        </div>
      </div>`
    });

    logger.info('OTP request accepted', {
      email,
      expiresAt,
      ip: meta.ip,
      userAgent: meta.userAgent,
      requestCountLastHour: recentCount + 1
    });

    return { success: true, message: 'OTP sent successfully' };
  }

  async verifyOtp(email, otp) {
    const otpRecord = await otpRepository.findLatestActiveByEmail(email);
    if (!otpRecord) {
      throw new ApiError(401, 'Invalid or expired OTP');
    }

    if (otpRecord.lockedUntil && new Date(otpRecord.lockedUntil) > new Date()) {
      throw new ApiError(429, 'Too many failed attempts. Try again later');
    }

    const isValid = await bcrypt.compare(otp, otpRecord.otpHash);
    if (!isValid) {
      await this._handleFailedAttempt(otpRecord);
      throw new ApiError(401, 'Invalid or expired OTP');
    }

    await otpRepository.markAsUsed(otpRecord);

    let user = await userRepository.findByEmail(email);
    if (!user) {
      user = await userRepository.create({
        name: email.split('@')[0],
        email,
        password: await bcrypt.hash(crypto.randomBytes(16).toString('hex'), 12),
        role: 'USER',
        isVerified: true
      });
    } else if (!user.isVerified) {
      await user.update({ isVerified: true });
      user.isVerified = true;
    }

    const accessToken = generateAccessToken({ id: user.id, uuid: user.uuid, email: user.email });
    const refreshToken = generateRefreshToken({ id: user.id, uuid: user.uuid, email: user.email });

    logger.info('OTP verified successfully', { email, userId: user.id });

    return {
      user: {
        uuid: user.uuid,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified
      },
      accessToken,
      refreshToken
    };
  }

  async _handleFailedAttempt(otpRecord) {
    const attempts = otpRecord.attempts + 1;
    const lockUntil = attempts >= OTP_MAX_ATTEMPTS ? new Date(Date.now() + 15 * 60 * 1000) : otpRecord.lockedUntil;
    await otpRepository.incrementAttempts(otpRecord, lockUntil);
    logger.warn('OTP verification failed', { email: otpRecord.email, attempts, lockedUntil: lockUntil });
  }
}

module.exports = new OtpService();
