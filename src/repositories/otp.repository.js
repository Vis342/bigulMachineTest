const { OtpVerification } = require('../models');
const { Op } = require('sequelize');

class OtpRepository {
  async create({ email, otpHash, expiresAt, lockedUntil = null }) {
    return OtpVerification.create({ email, otpHash, expiresAt, lockedUntil });
  }

  async invalidateActiveOtps(email) {
    return OtpVerification.update(
      { usedAt: new Date() },
      { where: { email, usedAt: null } }
    );
  }

  async findLatestActiveByEmail(email) {
    return OtpVerification.findOne({
      where: {
        email,
        usedAt: null,
        expiresAt: { [Op.gt]: new Date() },
        [Op.or]: [
          { lockedUntil: null },
          { lockedUntil: { [Op.lt]: new Date() } }
        ]
      },
      order: [['createdAt', 'DESC']]
    });
  }

  async markAsUsed(otpRecord) {
    return otpRecord.update({ usedAt: new Date() });
  }

  async incrementAttempts(otpRecord, lockUntil = null) {
    const nextAttempts = otpRecord.attempts + 1;
    return otpRecord.update({
      attempts: nextAttempts,
      lockedUntil: lockUntil || otpRecord.lockedUntil
    });
  }

  async findLatestByEmail(email) {
    return OtpVerification.findOne({
      where: { email },
      order: [['createdAt', 'DESC']]
    });
  }

  async countRecentRequests(email, windowMs) {
    const cutoff = new Date(Date.now() - windowMs);
    return OtpVerification.count({
      where: {
        email,
        createdAt: { [Op.gt]: cutoff }
      }
    });
  }
}

module.exports = new OtpRepository();
