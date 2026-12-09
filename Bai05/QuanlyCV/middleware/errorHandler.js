
function notFound(req, res, next) {
  res.status(404).json({
    success: false,
    message: 'Khong tim thay duong dan: ' + req.originalUrl
  });
}

function errorHandler(err, req, res, next) {
  console.error('SERVER ERROR:', err.message);

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: Object.values(err.errors)
        .map(error => error.message)
        .join('; ')
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Du lieu hoac ID khong hop le'
    });
  }

  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Cu phap JSON khong hop le'
    });
  }

  if (err.status === 413) {
    return res.status(400).json({
      success: false,
      message: 'Du lieu gui len qua lon'
    });
  }

  res.status(500).json({
    success: false,
    message: 'Loi may chu noi bo'
  });
}

module.exports = {
  notFound,
  errorHandler
};
