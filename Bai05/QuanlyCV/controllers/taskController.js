
const mongoose = require('mongoose');
const Task = require('../models/Task');

const FIELDS = [
  'title',
  'description',
  'dueDate',
  'priority',
  'status'
];

const PRIORITIES = ['low', 'medium', 'high'];
const STATUSES = ['pending', 'in_progress', 'completed'];

function isObject(value) {
  return value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value);
}

function validateTask(body, partial = false) {
  if (!isObject(body)) {
    return { error: 'Du lieu phai la JSON object' };
  }

  const keys = Object.keys(body);

  if (keys.length === 0) {
    return { error: 'Khong duoc gui du lieu rong' };
  }

  const unknown = keys.filter(key => !FIELDS.includes(key));

  if (unknown.length > 0) {
    return {
      error: 'Truong khong hop le: ' + unknown.join(', ')
    };
  }

  const data = {};

  for (const field of ['title', 'description']) {
    if (!partial && body[field] === undefined) {
      return { error: `Thieu truong ${field}` };
    }

    if (body[field] !== undefined) {
      if (typeof body[field] !== 'string') {
        return { error: `${field} phai la chuoi` };
      }

      const value = body[field].trim();
      const min = field === 'title' ? 3 : 1;
      const max = field === 'title' ? 150 : 2000;

      if (value.length < min || value.length > max) {
        return {
          error: `${field} phai co tu ${min} den ${max} ky tu`
        };
      }

      data[field] = value;
    }
  }

  if (!partial && body.dueDate === undefined) {
    return { error: 'Thieu truong dueDate' };
  }

  if (body.dueDate !== undefined) {
    if (
      typeof body.dueDate !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}(T.*)?$/.test(body.dueDate)
    ) {
      return {
        error: 'dueDate phai la chuoi ngay ISO hop le'
      };
    }

    const date = new Date(body.dueDate);

    if (Number.isNaN(date.getTime())) {
      return { error: 'Ngay dueDate khong hop le' };
    }

    // Xac nhan ngay khong bi JavaScript tu dong chinh lai.
    if (body.dueDate.slice(0, 10) !== date.toISOString().slice(0, 10)
        && !body.dueDate.includes('T')) {
      return { error: 'Ngay dueDate khong ton tai' };
    }

    data.dueDate = date;
  }

  if (body.priority !== undefined) {
    if (!PRIORITIES.includes(body.priority)) {
      return {
        error: 'priority chi nhan low, medium, high'
      };
    }
    data.priority = body.priority;
  }

  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) {
      return {
        error: 'status chi nhan pending, in_progress, completed'
      };
    }
    data.status = body.status;
  }

  return { data };
}

function checkId(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({
      success: false,
      message: 'ID cong viec khong hop le'
    });
    return false;
  }
  return true;
}

// GET /api/tasks
// GET /api/tasks?status=completed
// GET /api/tasks?priority=high
exports.getTasks = async (req, res, next) => {
  try {
    const { status, priority } = req.query;
    const filter = {};

    if (status !== undefined) {
      if (
        typeof status !== 'string' ||
        !STATUSES.includes(status)
      ) {
        return res.status(400).json({
          success: false,
          message: 'Gia tri status khong hop le'
        });
      }
      filter.status = status;
    }

    if (priority !== undefined) {
      if (
        typeof priority !== 'string' ||
        !PRIORITIES.includes(priority)
      ) {
        return res.status(400).json({
          success: false,
          message: 'Gia tri priority khong hop le'
        });
      }
      filter.priority = priority;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/tasks/:id
exports.getTaskById = async (req, res, next) => {
  try {
    if (!checkId(req, res)) return;

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Khong tim thay cong viec'
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/tasks
exports.createTask = async (req, res, next) => {
  try {
    const result = validateTask(req.body);

    if (result.error) {
      return res.status(400).json({
        success: false,
        message: result.error
      });
    }

    const task = await Task.create(result.data);

    res.status(201).json({
      success: true,
      message: 'Them cong viec thanh cong',
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/tasks/:id
exports.updateTask = async (req, res, next) => {
  try {
    if (!checkId(req, res)) return;

    const result = validateTask(req.body, true);

    if (result.error) {
      return res.status(400).json({
        success: false,
        message: result.error
      });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: result.data },
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Khong tim thay cong viec de cap nhat'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Cap nhat cong viec thanh cong',
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res, next) => {
  try {
    if (!checkId(req, res)) return;

    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Khong tim thay cong viec de xoa'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Xoa cong viec thanh cong',
      data: task
    });
  } catch (error) {
    next(error);
  }
};
