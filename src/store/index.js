import { configureStore } from "@reduxjs/toolkit";
// bookingSliceReducer do mình đặt vì trong Slice đang export default
import bookingReducer from "./../BookingPage/bookingSlice";

// Khởi tạo store
const store = configureStore({
  // Trong store quản lý child reducer
  reducer: {
    // Key:value => Key = value thì ghi 1 cái
    bookingReducer,
  },
});

export default store;
