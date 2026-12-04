
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Sử dụng CSS trong thư mục public
app.use(express.static(path.join(__dirname, 'public')));

// Hàm tạo giao diện chung
function layout(title, content, active = '') {
  const menu = [
    { url: '/', name: 'Trang chủ', key: 'home' },
    { url: '/about', name: 'Giới thiệu', key: 'about' },
    { url: '/skills', name: 'Kỹ năng', key: 'skills' },
    { url: '/hobbies', name: 'Sở thích', key: 'hobbies' },
    { url: '/contact', name: 'Liên hệ', key: 'contact' }
  ];

  const navigation = menu.map(item => `
    <a href="${item.url}"
       class="${active === item.key ? 'active' : ''}">
      ${item.name}
    </a>
  `).join('');

  return `
  <!DOCTYPE html>
  <html lang="vi">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport"
          content="width=device-width, initial-scale=1">
    <title>${title} | Rah Lan Thiên</title>
    <link rel="stylesheet" href="/style.css">
  </head>
  <body>
    <header class="header">
      <div class="brand">RAH LAN THIÊN</div>
      <nav>${navigation}</nav>
    </header>

    <main class="container">
      ${content}
    </main>

    <footer class="footer">
      <p>© 2026 Rah Lan Thiên | Personal Website</p>
      <p>Node.js - Express Framework - Bài 4 BT01</p>
    </footer>
  </body>
  </html>`;
}

// 1. Trang chủ
app.get('/', (req, res) => {
  res.send(layout('Trang chủ', `
    <section class="hero">
      <div class="avatar">RT</div>
      <p class="tag">PERSONAL WEBSITE</p>
      <h1>Xin chào, mình là Rah Lan Thiên</h1>
      <p>
        Chào mừng bạn đến với website giới thiệu cá nhân.
        Đây là dự án được xây dựng bằng Node.js và Express.
      </p>
      <a href="/about" class="button">Khám phá thêm →</a>
    </section>

    <section class="card">
      <h2>Thông tin cơ bản</h2>
      <p><strong>Họ tên:</strong> Rah Lan Thiên</p>
      <p><strong>Mã sinh viên:</strong> CDCNTT18A30</p>
      <p><strong>Lớp:</strong> CD-CNT18A</p>
      <p><strong>Ngành học:</strong> Công nghệ thông tin</p>
    </section>
  `, 'home'));
});

// 2. Trang giới thiệu
app.get('/about', (req, res) => {
  res.send(layout('Giới thiệu', `
    <section class="page-title">
      <span class="tag">ABOUT ME</span>
      <h1>Giới thiệu bản thân</h1>
      <p>Đôi nét về bản thân và định hướng học tập.</p>
    </section>

    <section class="card">
      <h2>Rah Lan Thiên</h2>
      <p>
        Mình là sinh viên ngành Công nghệ thông tin.
        Mình đang học lập trình website và phát triển
        ứng dụng bằng Node.js, Express và React Native.
      </p>
      <p>
        Mục tiêu của mình là nâng cao kỹ năng lập trình,
        xây dựng các dự án thực tế và tích lũy kinh nghiệm.
      </p>
    </section>

    <section class="card">
      <h2>Thông tin học tập</h2>
      <p><strong>Mã sinh viên:</strong> CDCNTT18A30</p>
      <p><strong>Lớp:</strong> CD-CNT18A</p>
      <p><strong>Lĩnh vực:</strong> Phát triển phần mềm</p>
    </section>
  `, 'about'));
});

// 3. Trang kỹ năng
app.get('/skills', (req, res) => {
  res.send(layout('Kỹ năng', `
    <section class="page-title">
      <span class="tag">MY SKILLS</span>
      <h1>Kỹ năng lập trình</h1>
      <p>Các công nghệ mình đang học và thực hành.</p>
    </section>

    <section class="grid">
      <div class="card">
        <div class="card-icon">🌐</div>
        <h2>HTML & CSS</h2>
        <p>Xây dựng bố cục và thiết kế giao diện website.</p>
      </div>

      <div class="card">
        <div class="card-icon">⚡</div>
        <h2>JavaScript</h2>
        <p>Xử lý logic và tương tác trong ứng dụng web.</p>
      </div>

      <div class="card">
        <div class="card-icon">🟢</div>
        <h2>Node.js & Express</h2>
        <p>Xây dựng Web Server, Route và Middleware.</p>
      </div>

      <div class="card">
        <div class="card-icon">🗄️</div>
        <h2>MongoDB</h2>
        <p>Lưu trữ, tìm kiếm và cập nhật cơ sở dữ liệu.</p>
      </div>

      <div class="card">
        <div class="card-icon">📱</div>
        <h2>React Native</h2>
        <p>Xây dựng ứng dụng di động đa nền tảng.</p>
      </div>

      <div class="card">
        <div class="card-icon">🔧</div>
        <h2>Git & GitHub</h2>
        <p>Quản lý mã nguồn và lưu trữ dự án.</p>
      </div>
    </section>
  `, 'skills'));
});

// 4. Trang sở thích
app.get('/hobbies', (req, res) => {
  res.send(layout('Sở thích', `
    <section class="page-title">
      <span class="tag">MY HOBBIES</span>
      <h1>Sở thích cá nhân</h1>
      <p>Một số hoạt động mình quan tâm.</p>
    </section>

    <section class="grid">
      <div class="card">
        <div class="card-icon">💻</div>
        <h2>Lập trình</h2>
        <p>Tìm hiểu công nghệ và xây dựng ứng dụng.</p>
      </div>

      <div class="card">
        <div class="card-icon">🎧</div>
        <h2>Nghe nhạc</h2>
        <p>Thư giãn và tìm cảm hứng sau giờ học.</p>
      </div>

      <div class="card">
        <div class="card-icon">🎮</div>
        <h2>Trò chơi điện tử</h2>
        <p>Giải trí và khám phá các trò chơi thú vị.</p>
      </div>
    </section>
  `, 'hobbies'));
});

// 5. Trang liên hệ
app.get('/contact', (req, res) => {
  res.send(layout('Liên hệ', `
    <section class="page-title">
      <span class="tag">CONTACT</span>
      <h1>Thông tin liên hệ</h1>
      <p>Thông tin học tập và trang mã nguồn.</p>
    </section>

    <section class="card">
      <h2>Liên hệ với Rah Lan Thiên</h2>
      <p><strong>Họ tên:</strong> Rah Lan Thiên</p>
      <p><strong>Mã sinh viên:</strong> CDCNTT18A30</p>
      <p><strong>Lớp:</strong> CD-CNT18A</p>
      <p>
        <strong>GitHub:</strong>
        <a href="https://github.com/rahlanthien24-crypto"
           target="_blank" rel="noopener noreferrer">
          github.com/rahlanthien24-crypto
        </a>
      </p>
    </section>
  `, 'contact'));
});

// 6. Xử lý lỗi 404
app.use((req, res) => {
  res.status(404).send(layout('404 - Không tìm thấy', `
    <section class="error-page">
      <h1>404</h1>
      <h2>Không tìm thấy trang!</h2>
      <p>Đường dẫn bạn truy cập không tồn tại.</p>
      <a href="/" class="button">← Quay về trang chủ</a>
    </section>
  `));
});

// Khởi động Web Server
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
