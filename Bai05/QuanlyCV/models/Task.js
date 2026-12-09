
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Vui long nhap tieu de'],
      trim: true,
      minlength: [3, 'Tieu de toi thieu 3 ky tu'],
      maxlength: [150, 'Tieu de toi da 150 ky tu']
    },

    description: {
      type: String,
      required: [true, 'Vui long nhap mo ta'],
      trim: true,
      maxlength: [2000, 'Mo ta toi da 2000 ky tu']
    },

    dueDate: {
      type: Date,
      required: [true, 'Vui long nhap thoi han']
    },

    priority: {
      type: String,
      enum: {
        values: ['low', 'medium', 'high'],
        message: 'Muc do uu tien khong hop le'
      },
      default: 'medium'
    },

    status: {
      type: String,
      enum: {
        values: ['pending', 'in_progress', 'completed'],
        message: 'Trang thai khong hop le'
      },
      default: 'pending'
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

module.exports = mongoose.model('Task', taskSchema);
