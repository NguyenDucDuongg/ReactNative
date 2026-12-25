# StudentApp – Ứng dụng quản lý sinh viên

## 1. Giới thiệu
StudentApp là ứng dụng quản lý sinh viên được xây dựng bằng React Native và Expo. Ứng dụng sử dụng SQLite để lưu trữ dữ liệu trên thiết bị.

## 2. Chức năng
- Thêm, sửa, xóa sinh viên.
- Quản lý lớp học.
- Tìm kiếm sinh viên theo mã hoặc họ tên.
- Lọc sinh viên theo lớp.
- Sắp xếp theo tên và điểm.
- Thống kê số lượng sinh viên và điểm trung bình từng lớp.
- Kiểm tra dữ liệu nhập và mã sinh viên không trùng lặp.

## 3. Công nghệ sử dụng
- React Native
- Expo
- expo-sqlite
- SQLite

## 4. Cấu trúc thư mục
```text
StudentApp/
├── App.js
├── database/
│   └── database.js
└── components/
    ├── StudentForm.js
    ├── StudentList.js
    └── ClassList.js
```
## 5. Liên kết Expo Snack
https://snack.expo.dev/@nguyenducduong/bai4-bt03?platform=ios

## 6. Hình ảnh ứng dụng
Màn hình danh sách sinh viên:<img width="131" height="262" alt="image" src="https://github.com/user-attachments/assets/f3ca26ad-ccf8-4c4a-a5ab-bf65e6b6d854" />

<img width="126" height="265" alt="image" src="https://github.com/user-attachments/assets/c5bc6dd2-a37c-4874-9c5e-bc8ac84adaf0" />

Màn hình quản lý lớp học:<img width="131" height="260" alt="image" src="https://github.com/user-attachments/assets/3c263bc5-94a9-47b0-834d-96dac4e6490e" />

Màn hình thống kê:<img width="139" height="266" alt="image" src="https://github.com/user-attachments/assets/55628563-bc1d-4750-bd53-dece76cfab2d" />


