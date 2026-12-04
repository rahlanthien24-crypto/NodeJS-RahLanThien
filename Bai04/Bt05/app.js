
const express = require('express');
const path = require('path');

const bookRoutes = require('./routes/bookRoutes');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: false, limit: '20kb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(logger);

// Trang chủ
app.get('/', (req, res) => {
  res.redirect('/books');
});

// Routes quản lý sách
app.use('/books', bookRoutes);

// Xử lý đường dẫn không tồn tại
app.use((req, res, next) => {
  const error = new Error('Đường dẫn không tồn tại.');
  error.status = 404;
  next(error);
});

// Middleware xử lý lỗi
app.use(errorHandler);

// Khởi động server
app.listen(PORT, '0.0.0.0', () => {
  console.log('=================================');
  console.log('THIÊN LIBRARY - QUẢN LÝ THƯ VIỆN');
  console.log(`Server chạy tại http://localhost:${PORT}`);
  console.log('=================================');
});
