
module.exports = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const time = new Date().toLocaleString('vi-VN');

    console.log(
      `[${time}] ${req.method} ${req.originalUrl}` +
      ` - HTTP ${res.statusCode} - ${Date.now() - start}ms`
    );
  });

  next();
};
