
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
    });

    res.end(`
        <!DOCTYPE html>
        <html lang="vi">
        <head>
            <meta charset="UTF-8">
            <title>HTTP Server đầu tiên</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #eaf2ff;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                    margin: 0;
                }

                .card {
                    background: white;
                    padding: 40px;
                    border-radius: 16px;
                    box-shadow: 0 8px 25px #00000020;
                    text-align: center;
                }

                h1 {
                    color: #2563eb;
                }

                h2 {
                    color: #1e293b;
                }

                p {
                    color: #64748b;
                    font-size: 18px;
                }

                .status {
                    background: #dcfce7;
                    color: #15803d;
                    padding: 12px;
                    border-radius: 8px;
                    margin-top: 25px;
                }
            </style>
        </head>

        <body>
            <div class="card">
                <h1>HTTP SERVER ĐẦU TIÊN</h1>
                <p>Xin chào! Đây là website Node.js của tôi.</p>

                <h2>Rah Lan Thiên</h2>

                <p>Mã sinh viên: CD-CNTT18A30</p>
                <p>Lớp: CD-CNTT18A</p>
                <p>Môn học: Lập trình Node.js</p>

                <div class="status">
                    Server đang hoạt động thành công!
                </div>

                <p>localhost:3000</p>
            </div>
        </body>
        </html>
    `);
});

server.listen(3000, () => {
    console.log('HTTP Server đang hoạt động!');
    console.log('Truy cập: http://localhost:3000');
});
