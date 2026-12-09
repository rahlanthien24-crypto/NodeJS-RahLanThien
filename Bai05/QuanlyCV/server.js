
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

const {
  notFound,
  errorHandler
} = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');

app.use(cors());
app.use(express.json({ limit: '50kb' }));

// Trang chu
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    application: 'THIEN TASK API',
    author: 'Rah Lan Thien',
    description: 'RESTful API quan ly cong viec ca nhan',
    version: '1.0.0',
    endpoints: {
      list: 'GET /api/tasks',
      detail: 'GET /api/tasks/:id',
      create: 'POST /api/tasks',
      update: 'PUT /api/tasks/:id',
      delete: 'DELETE /api/tasks/:id',
      completed: 'GET /api/tasks?status=completed',
      highPriority: 'GET /api/tasks?priority=high'
    }
  });
});

// Kiem tra server
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running'
  });
});

// RESTful API
app.use('/api/tasks', taskRoutes);

// Xu ly loi
app.use(notFound);
app.use(errorHandler);

// Ket noi MongoDB truoc khi chay server
async function startServer() {
  await connectDB();

  app.listen(PORT, '0.0.0.0', () => {
    console.log('================================');
    console.log('THIEN TASK API ONLINE');
    console.log('Author: Rah Lan Thien');
    console.log(`Local: http://localhost:${PORT}`);
    console.log(`API: http://localhost:${PORT}/api/tasks`);
    console.log('================================');
  });
}

startServer();
