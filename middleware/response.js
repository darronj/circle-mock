/**
 * Middleware to wrap JSON Server responses in Circle API format
 */
function formatResponse(req, res, next) {
  // Store original json method
  const originalJson = res.json.bind(res);

  // Override json method
  res.json = function(data) {
    // If already formatted (has success property), pass through
    if (data && typeof data === 'object' && 'success' in data) {
      return originalJson(data);
    }

    // Check if this is an error response
    if (res.statusCode >= 400) {
      return originalJson({
        success: false,
        error: {
          message: data.message || 'An error occurred',
          code: data.code || 'ERROR'
        }
      });
    }

    // Format successful response
    const formatted = {
      success: true,
      data: data
    };

    // Add pagination metadata if headers are present
    const totalCount = res.getHeader('X-Total-Count');
    const link = res.getHeader('Link');

    if (totalCount || link) {
      const page = parseInt(req.query._page || req.query.page || 1);
      const limit = parseInt(req.query._limit || req.query.per_page || 20);
      const total = parseInt(totalCount || 0);
      const totalPages = Math.ceil(total / limit);

      formatted.data = {
        items: Array.isArray(data) ? data : [data],
        meta: {
          current_page: page,
          per_page: limit,
          total_count: total,
          total_pages: totalPages
        }
      };
    }

    return originalJson(formatted);
  };

  next();
}

/**
 * Error handling middleware
 */
function handleErrors(err, req, res, next) {
  console.error('Error:', err);

  const statusCode = err.statusCode || err.status || 500;

  res.status(statusCode).json({
    success: false,
    error: {
      message: err.message || 'Internal server error',
      code: err.code || 'SERVER_ERROR'
    }
  });
}

module.exports = {
  formatResponse,
  handleErrors
};
