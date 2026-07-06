const buildPagination = ({ page = 1, limit = 10, sort = 'createdAt', order = 'DESC' }) => {
  const offset = (Number(page) - 1) * Number(limit);
  const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

  return {
    limit: Number(limit),
    offset: Math.max(offset, 0),
    order: [[sort, sortOrder]]
  };
};

module.exports = { buildPagination };
