const ApiError = require("../helpers/apiError");
const userRepository = require("../repositories/user.repository");
const { hashPassword, comparePassword } = require("../helpers/password.helper");
const { generateAccessToken } = require("../helpers/jwt.helper");
const ROLE = require("../constants/roles");
class AuthService {
  async register(payload) {
    const existing = await userRepository.findByEmail(payload.email);
    if (existing) {
      throw new ApiError(409, "Email already registered");
    }

    const user = await userRepository.create({
      name: payload.name,
      email: payload.email,
      password: await hashPassword(payload.password),
      role: ROLE.USER,
      isVerified: 1,
    });

    return {
      uuid: user.uuid,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  }

  async login(payload) {
    const user = await userRepository.findByEmail(payload.email);
    if (!user) {
      throw new ApiError(401, "Invalid credentials");
    }

    const passwordMatches = await comparePassword(
      payload.password,
      user.password,
    );
    if (!passwordMatches) {
      throw new ApiError(401, "Invalid credentials");
    }

    const token = generateAccessToken({
      id: user.id,
      uuid: user.uuid,
      role: user.role,
    });
    return {
      user: {
        uuid: user.uuid,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    };
  }
}

module.exports = new AuthService();
