
module.exports = (err, req, res, next) => {
  const status = err.status || 500;

  console.error(
    `[ERROR] ${req.method} ${req.originalUrl}`,
    err.message
  );

  res.status(status).render('error', {
    title: 'Thông báo lỗi',
    status,
    message: status === 500
      ? 'Đã xảy ra lỗi máy chủ. Vui lòng thử lại.'
      : err.message
  });
};
