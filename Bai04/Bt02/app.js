
const express = require('express');
const path = require('path');
const products = require('./products');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN').format(price) + ' đ';
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

function layout(title, content, active = '') {
  const menu = [
    { url: '/', label: 'Trang chủ', key: 'home' },
    { url: '/products', label: 'Sản phẩm', key: 'products' },
    { url: '/search', label: 'Tìm kiếm', key: 'search' },
    { url: '/filter', label: 'Lọc giá', key: 'filter' }
  ];

  const links = menu.map(item => `
    <a href="${item.url}"
       class="${active === item.key ? 'active' : ''}">
      ${item.label}
    </a>
  `).join('');

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHTML(title)} | Product Store</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <header class="header">
    <div class="header-inner">
      <a class="logo" href="/">PRODUCT STORE</a>
      <nav>${links}</nav>
    </div>
  </header>

  <main class="container">
    ${content}
  </main>

  <footer class="footer">
    <p>© 2026 PRODUCT STORE – Rah Lan Thiên</p>
    <p>Bài 4 – Bt02 | Node.js & Express</p>
  </footer>
</body>
</html>`;
}

function productCard(product) {
  return `
    <article class="product-card">
      <div class="product-icon">${product.icon}</div>
      <span class="category">${escapeHTML(product.category)}</span>
      <h3>${escapeHTML(product.name)}</h3>
      <p class="product-id">Mã: ${escapeHTML(product.id)}</p>
      <p class="price">${formatPrice(product.price)}</p>
      <a class="btn" href="/products/${encodeURIComponent(product.id)}">
        Xem chi tiết
      </a>
    </article>
  `;
}

function productGrid(items) {
  if (items.length === 0) {
    return `
      <div class="empty">
        <h2>Không tìm thấy sản phẩm</h2>
        <p>Vui lòng thử tên hoặc mức giá khác.</p>
        <a class="btn" href="/products">Xem tất cả sản phẩm</a>
      </div>
    `;
  }

  return `<div class="grid">${items.map(productCard).join('')}</div>`;
}

// TRANG CHỦ
app.get('/', (req, res) => {
  res.send(layout('Trang chủ', `
    <section class="hero">
      <span class="eyebrow">HỆ THỐNG TRA CỨU SẢN PHẨM</span>
      <h1>PRODUCT STORE</h1>
      <p>
        Website tra cứu sản phẩm được xây dựng bằng
        Node.js và Express Framework.
      </p>
      <p>Khám phá ${products.length} sản phẩm công nghệ trong hệ thống.</p>

      <div class="hero-actions">
        <a class="btn" href="/products">Xem danh sách sản phẩm</a>
        <a class="btn btn-light" href="/search">Tìm kiếm sản phẩm</a>
      </div>
    </section>

    <section class="info-card">
      <h2>Thông tin ứng dụng</h2>
      <p><strong>Sinh viên:</strong> Rah Lan Thiên</p>
      <p><strong>Mã sinh viên:</strong> CDCNTT18A30</p>
      <p><strong>Lớp:</strong> CD-CNT18A</p>
      <p><strong>Công nghệ:</strong> Node.js, Express, HTML, CSS</p>
    </section>
  `, 'home'));
});

// DANH SÁCH SẢN PHẨM
app.get('/products', (req, res) => {
  res.send(layout('Danh sách sản phẩm', `
    <div class="page-heading">
      <h1>Danh sách sản phẩm</h1>
      <p>Hiện có ${products.length} sản phẩm trong hệ thống.</p>
    </div>
    ${productGrid(products)}
  `, 'products'));
});

// CHI TIẾT SẢN PHẨM
app.get('/products/:id', (req, res) => {
  const id = req.params.id.toUpperCase();

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).send(layout('Không tìm thấy sản phẩm', `
      <section class="empty">
        <h1>Không tìm thấy sản phẩm</h1>
        <p>Mã sản phẩm ${escapeHTML(id)} không tồn tại.</p>
        <a class="btn" href="/products">Quay lại danh sách</a>
      </section>
    `));
  }

  res.send(layout(product.name, `
    <div class="page-heading">
      <h1>Chi tiết sản phẩm</h1>
      <p>Thông tin chi tiết của sản phẩm đã chọn.</p>
    </div>

    <section class="detail-card">
      <div class="detail-icon">${product.icon}</div>
      <div class="detail-info">
        <span class="category">${escapeHTML(product.category)}</span>
        <h2>${escapeHTML(product.name)}</h2>
        <p><strong>Mã sản phẩm:</strong> ${escapeHTML(product.id)}</p>
        <p><strong>Danh mục:</strong> ${escapeHTML(product.category)}</p>
        <p><strong>Mô tả:</strong> ${escapeHTML(product.description)}</p>
        <p class="price">${formatPrice(product.price)}</p>
        <a class="btn" href="/products">← Quay lại danh sách</a>
      </div>
    </section>
  `, 'products'));
});

// TÌM KIẾM THEO TÊN
app.get('/search', (req, res) => {
  const rawName = req.query.name;
  const name = typeof rawName === 'string' ? rawName.trim() : '';

  const results = name
    ? products.filter(p =>
        p.name.toLocaleLowerCase('vi').includes(
          name.toLocaleLowerCase('vi')
        )
      )
    : [];

  res.send(layout('Tìm kiếm sản phẩm', `
    <div class="page-heading">
      <h1>Tìm kiếm sản phẩm</h1>
      <p>Nhập tên sản phẩm để tìm kiếm.</p>
    </div>

    <form class="search-form" action="/search" method="GET">
      <label for="name">Tên sản phẩm</label>
      <div class="form-row">
        <input
          id="name"
          type="text"
          name="name"
          value="${escapeHTML(name)}"
          placeholder="Ví dụ: Laptop, Samsung, Logitech..."
          required
        >
        <button type="submit" class="btn">Tìm kiếm</button>
      </div>
    </form>

    ${
      name
        ? `<h2 class="result-title">
             Kết quả cho "${escapeHTML(name)}": ${results.length} sản phẩm
           </h2>
           ${productGrid(results)}`
        : `<div class="hint">Nhập tên và nhấn Tìm kiếm để xem kết quả.</div>`
    }
  `, 'search'));
});

// LỌC SẢN PHẨM THEO GIÁ
app.get('/filter', (req, res) => {
  const rawPrice = req.query.maxPrice;
  const value = typeof rawPrice === 'string' ? rawPrice.trim() : '';

  const maxPrice = Number(value);
  const hasInput = rawPrice !== undefined;
  const valid = value !== '' &&
    Number.isFinite(maxPrice) &&
    maxPrice >= 0;

  const results = valid
    ? products.filter(p => p.price <= maxPrice)
    : [];

  res.send(layout('Lọc theo giá', `
    <div class="page-heading">
      <h1>Lọc sản phẩm theo giá</h1>
      <p>Nhập mức giá tối đa để xem các sản phẩm phù hợp.</p>
    </div>

    <form class="search-form" action="/filter" method="GET">
      <label for="maxPrice">Giá tối đa (VNĐ)</label>
      <div class="form-row">
        <input
          id="maxPrice"
          type="number"
          name="maxPrice"
          min="0"
          step="1"
          value="${escapeHTML(value)}"
          placeholder="Ví dụ: 2000000"
          required
        >
        <button type="submit" class="btn">Lọc sản phẩm</button>
      </div>
    </form>

    ${
      !hasInput
        ? `<div class="hint">Nhập giá tối đa để lọc sản phẩm.</div>`
        : !valid
          ? `<div class="alert">Giá phải là số hợp lệ từ 0 trở lên.</div>`
          : `<h2 class="result-title">
               Sản phẩm có giá không quá ${formatPrice(maxPrice)}
               (${results.length} sản phẩm)
             </h2>
             ${productGrid(results)}`
    }
  `, 'filter'));
});

// XỬ LÝ ROUTE KHÔNG TỒN TẠI
app.use((req, res) => {
  res.status(404).send(layout('404 - Không tìm thấy', `
    <section class="empty error-page">
      <div class="error-number">404</div>
      <h1>Không tìm thấy trang</h1>
      <p>Đường dẫn bạn truy cập không tồn tại.</p>
      <a class="btn" href="/">Quay về trang chủ</a>
    </section>
  `));
});

// KHỞI ĐỘNG SERVER
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
