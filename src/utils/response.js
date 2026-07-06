const successResponse = (res, message, data = {}, status = 200) => res.status(status).json({ success: true, message, data });

const errorResponse = (res, message, error = {}, status = 500) => res.status(status).json({ success: false, message, error });

module.exports = {
  successResponse,
  errorResponse
};
