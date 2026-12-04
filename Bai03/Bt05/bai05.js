
const { MongoClient } = require('mongodb');

const uri = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();
    console.log('Kết nối MongoDB thành công!');

    const db = client.db('qlsinhvien');
    const students = db.collection('students');

    // 1. Tìm sinh viên có điểm >= 7
    console.log('\n===== SINH VIÊN CÓ ĐIỂM >= 7 =====');

    const danhSachLoc = await students
      .find({ diem: { $gte: 7 } })
      .toArray();

    console.table(danhSachLoc);

    // 2. Sắp xếp điểm giảm dần
    console.log('\n===== SẮP XẾP ĐIỂM GIẢM DẦN =====');

    const danhSachSapXep = await students
      .find({})
      .sort({ diem: -1 })
      .toArray();

    console.table(danhSachSapXep);

    // 3. Cập nhật điểm theo mã sinh viên
    console.log('\n===== CẬP NHẬT ĐIỂM =====');

    const sinhVien = await students.findOne({
      masv: 'CD-CNTT18A30',
    });

    if (sinhVien) {
      const ketQua = await students.updateOne(
        { masv: 'CD-CNTT18A30' },
        { $set: { diem: 9 } }
      );

      console.log('Số sinh viên được cập nhật:', ketQua.matchedCount);

      // 4. Hiển thị thông tin sau cập nhật
      const sauCapNhat = await students.findOne({
        masv: 'CD-CNTT18A30',
      });

      console.log('\n===== THÔNG TIN SAU CẬP NHẬT =====');
      console.table([sauCapNhat]);
    } else {
      console.log(
        'Không tìm thấy sinh viên CD-CNTT18A30. Hãy kiểm tra mã SV trong Bài 4.'
      );
    }
  } catch (error) {
    console.error('Lỗi:', error.message);
  } finally {
    await client.close();
  }
}

main();
