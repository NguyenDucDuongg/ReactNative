# Bài tập 10: Ứng dụng giỏ hàng mini

**Tên ứng dụng:** ShoppingApp  
**Sinh viên:** Nguyễn Đức Dưỡng

## 1. Giới thiệu
Xây dựng ứng dụng mua sắm mini bằng React Native, cho phép người dùng xem sản phẩm, thêm vào giỏ hàng và thanh toán mô phỏng.

## 2. Chức năng
- Hiển thị danh sách 8 sản phẩm.
- Xem thông tin chi tiết sản phẩm.
- Thêm sản phẩm vào giỏ hàng.
- Tăng, giảm số lượng hoặc xóa sản phẩm.
- Tự động tính tổng số lượng và tổng tiền.
- Hiển thị số lượng sản phẩm trên biểu tượng giỏ hàng.
- Thanh toán mô phỏng và thông báo thành công.

## 3. Công nghệ sử dụng
- React Native.
- Expo Snack.
- React Hooks (`useState`, `useReducer`, `useContext`).
- StyleSheet.

## 4. Cấu trúc thư mục
```text
Bt10/
├── App.js
├── components/
├── screens/
├── redux/
│   ├── store.js
│   └── cartSlice.js
└── data/
    └── products.js
```

## 5. Liên kết ứng dụng
- Expo Snack: https://snack.expo.dev/@nguyenducduong/bai2-bt10

## 6. Ghi chú
Bài thực hành sử dụng `useReducer` và `useContext` để quản lý giỏ hàng dùng chung, thay cho thư viện Redux.
