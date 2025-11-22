import { createSlice } from "@reduxjs/toolkit";
import data from "./danhSachGhe.json";

// State ban đầu của Redux cho việc đặt ghế
// Dữ liệu khởi tạo ban đầu là data
const initialState = {
  chairList: data,
  selectedSeats: [], // Danh sách ghế đang chọn
};

/**
 * Slice có nhiệm vụ:
 * 1. Tạo State riêng cho phần booking => Sử dụng từ initialState
 * 2. Tạo ra reducer
 *      - Reducer là nơi xử lý logic thay đổi dữ liệu
 * 3. Tạo action
 *      - Chọn ghế, hủy ghế
 */

// CreateSlice dùng để tạo reducer
const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    // Action Chọn ghế
    // Tự đặt tên action: Truyền vào 2 đối số là Sate và Action
    // State đại diện cho những thứ khai báo ở initialState
    // Action: Đại diện cho tất cả hành động của project
    setChonGhe: (state, action) => {
      // lấy data từ action
      const seat = action.payload;

      // Nếu ghế đã đặt thì return => mặc định là false = chưa đặt
      if (seat.daDat) return;

      // Check ghế đã có trong danh sách selectedSeat
      // state.selectedSeats => lấy array ghế đã chọn ra
      const index = state.selectedSeats.findIndex(
        (item) => item.soGhe === seat.soGhe
      );

      // Nếu chưa có ghế
      if (index === -1) {
        // state.selectedSeats => lấy array ghế đã chọn và PUSH ghế mới vào
        state.selectedSeats.push(seat);
      } else {
        // Nếu ghế đã chọn => user nhấn 2 lần => xóa nó đi
        state.selectedSeats.splice(index, 1);
      }
    },

    // reducer confirmBooking xác nhận đặt ghế
    // confirmBooking chỉ có state không có action vì không truyền data vào
    // reducer này lấy data ở selectedSeats => ghế đã chọn và update daDat thành true
    confirmBooking: (state) => {
      // Loop in selectedSeats
      state.selectedSeats.forEach((selected) => {
        // Lấy danh sách ghế gốc trong ChairList
        state.chairList.forEach((row) => {
          // tìm ghế đã đặt trong danh sách gốc
          const seat = row.danhSachGhe.find(
            (ghe) => ghe.soGhe === selected.soGhe
          );
          // update daDat => true
          if (seat) {
            seat.daDat = true;
          }
        });
      });

      // Sau khi confirm => reset selectedSeats
      state.selectedSeats = [];
    },
  },
});

// export action
export const { setChonGhe, confirmBooking } = bookingSlice.actions;

// export reducer
export default bookingSlice.reducer;
