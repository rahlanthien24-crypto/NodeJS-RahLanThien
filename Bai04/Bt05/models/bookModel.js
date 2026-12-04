
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/books.json');

function getAll() {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function saveAll(books) {
  fs.writeFileSync(
    filePath,
    JSON.stringify(books, null, 2),
    'utf8'
  );
}

function findById(id) {
  return getAll().find(
    book => book.id === String(id).toUpperCase()
  );
}

function search(keyword) {
  const text = String(keyword || '')
    .trim()
    .toLocaleLowerCase('vi');

  if (!text) return getAll();

  return getAll().filter(book =>
    [book.id, book.name, book.author, book.category]
      .some(value =>
        String(value)
          .toLocaleLowerCase('vi')
          .includes(text)
      )
  );
}

function create(book) {
  const books = getAll();

  if (books.some(item => item.id === book.id)) {
    return false;
  }

  books.push(book);
  saveAll(books);
  return true;
}

function update(id, book) {
  const books = getAll();
  const index = books.findIndex(item => item.id === id);

  if (index === -1) return false;

  books[index] = { ...book, id };
  saveAll(books);
  return true;
}

function remove(id) {
  const books = getAll();
  const filtered = books.filter(book => book.id !== id);

  if (filtered.length === books.length) return false;

  saveAll(filtered);
  return true;
}

module.exports = {
  getAll,
  findById,
  search,
  create,
  update,
  remove
};
