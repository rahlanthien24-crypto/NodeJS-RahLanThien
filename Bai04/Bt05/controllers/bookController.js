
const Book = require('../models/bookModel');

function validateBook(body, isEdit = false) {
  const id = String(body.id || '').trim().toUpperCase();
  const name = String(body.name || '').trim();
  const author = String(body.author || '').trim();
  const category = String(body.category || '').trim();

  const yearText = String(body.year ?? '').trim();
  const quantityText = String(body.quantity ?? '').trim();

  const year = Number(yearText);
  const quantity = Number(quantityText);
  const errors = [];

  if (!isEdit && !/^[A-Z0-9_-]{2,20}$/.test(id)) {
    errors.push('Mã sách phải có 2-20 ký tự chữ, số, _ hoặc -.');
  }

  if (!name || name.length > 150) {
    errors.push('Tên sách phải từ 1 đến 150 ký tự.');
  }

  if (!author || author.length > 100) {
    errors.push('Vui lòng nhập tác giả hợp lệ.');
  }

  if (!category || category.length > 100) {
    errors.push('Vui lòng nhập thể loại hợp lệ.');
  }

  const currentYear = new Date().getFullYear();

  if (
    yearText === '' ||
    !Number.isInteger(year) ||
    year < 1450 ||
    year > currentYear
  ) {
    errors.push('Năm xuất bản không hợp lệ.');
  }

  if (
    quantityText === '' ||
    !Number.isInteger(quantity) ||
    quantity < 0 ||
    quantity > 100000
  ) {
    errors.push('Số lượng phải là số nguyên từ 0 đến 100000.');
  }

  return {
    errors,
    book: { id, name, author, category, year, quantity }
  };
}

exports.list = (req, res) => {
  const keyword = String(req.query.q || '').trim();
  const books = Book.search(keyword);

  res.render('index', {
    title: 'Danh sách sách',
    books,
    keyword,
    total: Book.getAll().length,
    message: req.query.message || ''
  });
};

exports.detail = (req, res, next) => {
  const book = Book.findById(req.params.id);

  if (!book) {
    const error = new Error('Không tìm thấy sách.');
    error.status = 404;
    return next(error);
  }

  res.render('detail', {
    title: 'Chi tiết sách',
    book
  });
};

exports.showAdd = (req, res) => {
  res.render('form', {
    title: 'Thêm sách mới',
    book: {},
    errors: [],
    isEdit: false
  });
};

exports.add = (req, res) => {
  const { errors, book } = validateBook(req.body);

  if (Book.findById(book.id)) {
    errors.push('Mã sách đã tồn tại.');
  }

  if (errors.length) {
    return res.status(400).render('form', {
      title: 'Thêm sách mới',
      book,
      errors,
      isEdit: false
    });
  }

  Book.create(book);
  res.redirect('/books?message=added');
};

exports.showEdit = (req, res, next) => {
  const book = Book.findById(req.params.id);

  if (!book) {
    const error = new Error('Không tìm thấy sách.');
    error.status = 404;
    return next(error);
  }

  res.render('form', {
    title: 'Sửa thông tin sách',
    book,
    errors: [],
    isEdit: true
  });
};

exports.edit = (req, res, next) => {
  const id = req.params.id.toUpperCase();

  if (!Book.findById(id)) {
    const error = new Error('Không tìm thấy sách.');
    error.status = 404;
    return next(error);
  }

  const { errors, book } = validateBook(req.body, true);

  if (errors.length) {
    return res.status(400).render('form', {
      title: 'Sửa thông tin sách',
      book: { ...book, id },
      errors,
      isEdit: true
    });
  }

  Book.update(id, book);
  res.redirect('/books?message=updated');
};

exports.delete = (req, res, next) => {
  const success = Book.remove(req.params.id.toUpperCase());

  if (!success) {
    const error = new Error('Không tìm thấy sách cần xóa.');
    error.status = 404;
    return next(error);
  }

  res.redirect('/books?message=deleted');
};
