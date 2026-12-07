
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Mã quản trị giả lập phục vụ bài thực hành
const ADMIN_CODE = process.env.ADMIN_CODE || '123456';

// Lưu thống kê trong bộ nhớ
const monitor = {
  total: 0,
  success: 0,
  forbidden: 0,
  notFound: 0,
  other: 0,
  requests: []
};

app.use(express.urlencoded({
  extended: false,
  limit: '10kb'
}));

// Middleware đếm yêu cầu và ghi nhật ký
app.use((req, res, next) => {
  monitor.total++;

  const start = Date.now();

  res.on('finish', () => {
    const status = res.statusCode;

    if (status === 200) {
      monitor.success++;
    } else if (status === 403) {
      monitor.forbidden++;
    } else if (status === 404) {
      monitor.notFound++;
    } else {
      monitor.other++;
    }

    const time = new Date().toLocaleString('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh'
    });

    const duration = Date.now() - start;

    const item = {
      time,
      method: req.method,
      url: req.originalUrl,
      status,
      duration
    };

    monitor.requests.unshift(item);

    // Chỉ giữ 30 log gần nhất trong giao diện
    if (monitor.requests.length > 30) {
      monitor.requests.pop();
    }

    console.log(
      `[${time}] ${req.method} ${req.originalUrl}` +
      ` - HTTP ${status} - ${duration}ms`
    );
  });

  next();
});

// CSS
app.use(express.static('public'));

// Chống chèn HTML từ giá trị người dùng
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Tạo giao diện chung
function layout(title, content, active = '') {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport"
        content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} | THIÊN ACCESS MONITOR</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <header class="header">
    <div class="nav">
      <a class="logo" href="/">
        <span class="logo-icon">◈</span>
        THIÊN <span>ACCESS MONITOR</span>
      </a>

      <nav class="links">
        <a class="${active === 'home' ? 'selected' : ''}"
           href="/">Dashboard</a>

        <a class="${active === 'news' ? 'selected' : ''}"
           href="/news">Tin tức</a>

        <a class="${active === 'admin' ? 'selected' : ''}"
           href="/admin">Quản trị</a>

        <a class="${active === 'stats' ? 'selected' : ''}"
           href="/stats">Thống kê</a>
      </nav>
    </div>
  </header>

  <main class="container">
    ${content}
  </main>

  <footer class="footer">
    <p>THIÊN ACCESS MONITOR SYSTEM</p>
    <p>Rah Lan Thiên | CDCNTT18A30 | CD-CNT18A</p>
    <p>Node.js · Express · Middleware · HTTP Monitoring</p>
  </footer>
</body>
</html>`;
}

function heading(code, title, subtitle) {
  return `
    <div class="page-heading">
      <span class="eyebrow">${code}</span>
      <h1>${title}</h1>
      <p>${subtitle}</p>
    </div>
  `;
}

function statCard(label, value, description, color = '') {
  return `
    <div class="stat-card ${color}">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${description}</small>
    </div>
  `;
}

function getLogsTable() {
  const rows = monitor.requests.slice(0, 15).map(item => {
    let statusClass = 'status-other';

    if (item.status === 200) statusClass = 'status-ok';
    if (item.status === 403) statusClass = 'status-forbidden';
    if (item.status === 404) statusClass = 'status-notfound';

    return `
      <tr>
        <td>${escapeHtml(item.time)}</td>
        <td>
          <span class="method">${escapeHtml(item.method)}</span>
        </td>
        <td class="url">${escapeHtml(item.url)}</td>
        <td>
          <span class="status ${statusClass}">
            ${item.status}
          </span>
        </td>
        <td>${item.duration}ms</td>
      </tr>
    `;
  }).join('');

  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Thời gian</th>
            <th>Method</th>
            <th>Đường dẫn</th>
            <th>HTTP</th>
            <th>Xử lý</th>
          </tr>
        </thead>
        <tbody>
          ${rows || '<tr><td colspan="5">Chưa có nhật ký.</td></tr>'}
        </tbody>
      </table>
    </div>
  `;
}

// Trang chủ - HTTP 200
app.get('/', (req, res) => {
  const content = `
    <section class="hero">
      <div>
        <span class="eyebrow">SECURITY & TRAFFIC DASHBOARD</span>

        <h1>Giám sát truy cập<br>
          <em>thông minh và trực quan</em>
        </h1>

        <p>
          Hệ thống theo dõi truy cập website, ghi nhật ký
          hoạt động và kiểm soát truy cập quản trị.
        </p>

        <div class="buttons">
          <a class="btn" href="/stats">Xem thống kê →</a>
          <a class="btn btn-outline" href="/admin">
            Quản trị hệ thống
          </a>
        </div>
      </div>

      <div class="hero-visual">
        <div class="pulse">◎</div>
        <strong>SERVER ONLINE</strong>
        <span>EXPRESS MONITORING ACTIVE</span>
        <div class="scan-line"></div>
      </div>
    </section>

    <section class="stats-grid">
      ${statCard('TỔNG YÊU CẦU', monitor.total,
        'HTTP requests', 'blue')}
      ${statCard('TRUY CẬP HỢP LỆ', monitor.success,
        'HTTP 200', 'green')}
      ${statCard('BỊ TỪ CHỐI', monitor.forbidden,
        'HTTP 403', 'orange')}
      ${statCard('KHÔNG TỒN TẠI', monitor.notFound,
        'HTTP 404', 'red')}
    </section>

    <section class="panel">
      <div class="panel-heading">
        <div>
          <span class="eyebrow">SYSTEM FEATURES</span>
          <h2>Chức năng hệ thống</h2>
        </div>
        <span class="online-dot">Đang hoạt động</span>
      </div>

      <div class="feature-grid">
        <a class="feature" href="/news">
          <span class="feature-icon">▤</span>
          <h3>Tin tức hệ thống</h3>
          <p>Xem thông báo và trạng thái hoạt động.</p>
          <b>Khám phá →</b>
        </a>

        <a class="feature" href="/admin">
          <span class="feature-icon">⬡</span>
          <h3>Quản trị</h3>
          <p>Kiểm tra quyền truy cập bằng mã giả lập.</p>
          <b>Truy cập →</b>
        </a>

        <a class="feature" href="/stats">
          <span class="feature-icon">▥</span>
          <h3>Thống kê truy cập</h3>
          <p>Theo dõi số yêu cầu và nhật ký HTTP.</p>
          <b>Xem dữ liệu →</b>
        </a>
      </div>
    </section>
  `;

  res.status(200).send(layout(
    'Dashboard',
    content,
    'home'
  ));
});

// Trang tin tức - HTTP 200
app.get('/news', (req, res) => {
  const content = `
    ${heading(
      'SYSTEM NEWS',
      'Tin tức & thông báo',
      'Thông tin minh họa về hệ thống giám sát truy cập.'
    )}

    <div class="news-grid">
      <article class="news-card">
        <span class="tag">HỆ THỐNG</span>
        <h2>Hệ thống giám sát đã được kích hoạt</h2>
        <p>
          Website sử dụng Express Middleware để ghi lại
          các yêu cầu gửi đến máy chủ.
        </p>
      </article>

      <article class="news-card">
        <span class="tag">BẢO MẬT</span>
        <h2>Kiểm soát truy cập trang quản trị</h2>
        <p>
          Trang quản trị yêu cầu mã truy cập giả lập.
          Mã không hợp lệ được trả về HTTP 403.
        </p>
      </article>

      <article class="news-card">
        <span class="tag">THỐNG KÊ</span>
        <h2>Theo dõi các mã trạng thái HTTP</h2>
        <p>
          Hệ thống phân loại các yêu cầu theo
          mã trạng thái 200, 403 và 404.
        </p>
      </article>
    </div>
  `;

  res.status(200).send(layout(
    'Tin tức',
    content,
    'news'
  ));
});

// Form quản trị
app.get('/admin', (req, res) => {
  const content = `
    ${heading(
      'ACCESS CONTROL',
      'Kiểm soát truy cập',
      'Nhập mã truy cập giả lập để kiểm tra quyền quản trị.'
    )}

    <section class="login-card">
      <div class="lock-icon">⬡</div>
      <h2>Xác thực quản trị</h2>
      <p>Chỉ dành cho người có mã truy cập hợp lệ.</p>

      <form method="POST" action="/admin">
        <label for="code">Mã truy cập</label>
        <input
          id="code"
          name="code"
          type="password"
          placeholder="Nhập mã quản trị"
          autocomplete="off"
          required
        >
        <button class="btn btn-full" type="submit">
          Xác thực quyền truy cập
        </button>
      </form>

      <p class="hint">
        Mã thử nghiệm của bài thực hành: 123456
      </p>
    </section>
  `;

  res.status(200).send(layout(
    'Quản trị',
    content,
    'admin'
  ));
});

// Middleware kiểm tra mã truy cập
function checkAdmin(req, res, next) {
  const code = String(req.body.code || '');

  if (code === ADMIN_CODE) {
    return next();
  }

  return res.status(403).send(layout(
    'Truy cập bị từ chối',
    `
      <section class="result-page">
        <div class="result-code danger-text">403</div>
        <h1>Truy cập bị từ chối</h1>
        <p>Mã quản trị không hợp lệ.</p>
        <span class="status status-forbidden">HTTP 403</span>
        <div class="buttons center">
          <a href="/admin" class="btn">Thử lại</a>
          <a href="/" class="btn btn-outline">Trang chủ</a>
        </div>
      </section>
    `,
    'admin'
  ));
}

// Đăng nhập quản trị thành công
app.post('/admin', checkAdmin, (req, res) => {
  res.status(200).send(layout(
    'Quản trị thành công',
    `
      <section class="result-page">
        <div class="result-code success-text">200</div>
        <h1>Xác thực thành công</h1>
        <p>Bạn đã nhập đúng mã quản trị giả lập.</p>
        <span class="status status-ok">HTTP 200</span>

        <div class="buttons center">
          <a class="btn" href="/stats">Xem thống kê</a>
          <a class="btn btn-outline" href="/">Trang chủ</a>
        </div>
      </section>
    `,
    'admin'
  ));
});

// Trang thống kê - HTTP 200
app.get('/stats', (req, res) => {
  const content = `
    ${heading(
      'ANALYTICS CENTER',
      'Thống kê truy cập',
      'Dữ liệu giám sát các yêu cầu đã gửi tới máy chủ.'
    )}

    <section class="stats-grid">
      ${statCard('TỔNG REQUEST', monitor.total,
        'Từ lúc khởi động server', 'blue')}
      ${statCard('HTTP 200', monitor.success,
        'Yêu cầu thành công', 'green')}
      ${statCard('HTTP 403', monitor.forbidden,
        'Truy cập bị từ chối', 'orange')}
      ${statCard('HTTP 404', monitor.notFound,
        'Không tìm thấy', 'red')}
    </section>

    <section class="panel">
      <div class="panel-heading">
        <div>
          <span class="eyebrow">SERVER ACTIVITY</span>
          <h2>Nhật ký truy cập gần đây</h2>
        </div>
        <a href="/stats" class="btn">Làm mới ↻</a>
      </div>

      ${getLogsTable()}

      <p class="table-note">
        Dữ liệu thống kê lưu tạm trong bộ nhớ RAM.
        Khi server khởi động lại, các bộ đếm sẽ về 0.
      </p>
    </section>
  `;

  res.status(200).send(layout(
    'Thống kê',
    content,
    'stats'
  ));
});

// Xử lý đường dẫn không tồn tại - HTTP 404
app.use((req, res) => {
  res.status(404).send(layout(
    'Không tìm thấy',
    `
      <section class="result-page">
        <div class="result-code danger-text">404</div>
        <h1>Không tìm thấy trang</h1>
        <p>Đường dẫn bạn yêu cầu không tồn tại.</p>
        <span class="status status-notfound">HTTP 404</span>
        <div class="buttons center">
          <a class="btn" href="/">Về trang chủ</a>
        </div>
      </section>
    `
  ));
});

// Middleware xử lý lỗi server
app.use((err, req, res, next) => {
  console.error('[SERVER ERROR]', err.message);

  if (res.headersSent) {
    return next(err);
  }

  res.status(500).send(layout(
    'Lỗi máy chủ',
    `
      <section class="result-page">
        <div class="result-code danger-text">500</div>
        <h1>Lỗi hệ thống</h1>
        <p>Máy chủ gặp sự cố khi xử lý yêu cầu.</p>
        <a class="btn" href="/">Trang chủ</a>
      </section>
    `
  ));
});

// Khởi động server
app.listen(PORT, '0.0.0.0', () => {
  console.log('========================================');
  console.log('THIÊN ACCESS MONITOR - BT03');
  console.log(`Server: http://localhost:${PORT}`);
  console.log('Admin demo code: 123456');
  console.log('========================================');
});
