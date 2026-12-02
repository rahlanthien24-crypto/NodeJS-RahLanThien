
const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {

    if (req.url === '/') {
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(`
            <!DOCTYPE html>
            <html lang="vi">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport"
                      content="width=device-width, initial-scale=1.0">
                <title>HTTP Server - Kiểm thử GĐ2</title>

                <style>
                    * {
                        box-sizing: border-box;
                    }

                    body {
                        margin: 0;
                        font-family: Arial, sans-serif;
                        background: #0f172a;
                        color: white;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        min-height: 100vh;
                        padding: 20px;
                    }

                    .card {
                        width: 550px;
                        background: #1e293b;
                        border: 1px solid #334155;
                        border-radius: 20px;
                        padding: 35px;
                        box-shadow: 0 15px 40px #00000050;
                    }

                    .label {
                        color: #38bdf8;
                        font-size: 14px;
                        letter-spacing: 3px;
                        font-weight: bold;
                    }

                    h1 {
                        font-size: 30px;
                        margin-bottom: 8px;
                    }

                    .subtitle {
                        color: #94a3b8;
                        line-height: 1.6;
                    }

                    .info {
                        background: #0f172a;
                        border-radius: 12px;
                        padding: 20px;
                        margin-top: 25px;
                    }

                    .row {
                        border-bottom: 1px solid #334155;
                        padding: 12px 0;
                    }

                    .row:last-child {
                        border-bottom: none;
                    }

                    .row span {
                        color: #94a3b8;
                    }

                    .row strong {
                        display: block;
                        margin-top: 8px;
                        color: #f8fafc;
                        font-size: 18px;
                    }

                    .status {
                        background: #064e3b;
                        color: #6ee7b7;
                        padding: 15px;
                        border-radius: 10px;
                        margin-top: 25px;
                        text-align: center;
                    }

                    .footer {
                        text-align: center;
                        font-size: 13px;
                        color: #94a3b8;
                        margin-top: 25px;
                    }
                </style>
            </head>

            <body>
                <div class="card">
                    <div class="label">NODE.JS DEVELOPMENT</div>

                    <h1>HTTP SERVER - GĐ2</h1>

                    <p class="subtitle">
                        Thực hành xây dựng máy chủ HTTP
                        bằng Node.js thuần.
                    </p>

                    <div class="info">
                        <div class="row">
                            <span>Họ và tên sinh viên</span>
                            <strong>Rah Lan Thiên</strong>
                        </div>

                        <div class="row">
                            <span>Mã sinh viên</span>
                            <strong>CD-CNTT18A30</strong>
                        </div>

                        <div class="row">
                            <span>Lớp</span>
                            <strong>CD-CNTT18A</strong>
                        </div>

                        <div class="row">
                            <span>Cổng máy chủ</span>
                            <strong>3000</strong>
                        </div>

                        <div class="row">
                            <span>HTTP Status</span>
                            <strong>200 OK</strong>
                        </div>
                    </div>

                    <div class="status">
                        ● Server đang hoạt động
                    </div>

                    <div class="footer">
                        localhost:3000 | Kiểm thử GĐ2
                    </div>
                </div>
            </body>
            </html>
        `);

    } else {
        res.writeHead(404, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(`
            <h1>404 - Không tìm thấy trang</h1>
            <a href="/">Quay về trang chủ</a>
        `);
    }
});

server.listen(PORT, () => {
    console.log('================================');
    console.log('HTTP SERVER - KIEM THU GD2');
    console.log('Sinh vien: Rah Lan Thien');
    console.log('Ma sinh vien: CD-CNTT18A30');
    console.log('Server dang hoat dong!');
    console.log('http://localhost:3000');
    console.log('================================');
});
