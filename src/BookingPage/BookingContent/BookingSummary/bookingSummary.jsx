import { useSelector, useDispatch } from "react-redux";
import { confirmBooking } from "./../../bookingSlice";

export default function BookingSummary() {
  // 1. useSelector → lấy selectedSeats từ Redux
  const selectedSeats = useSelector(
    (state) => state.bookingReducer.selectedSeats
  );

  /**
   * selectedSeats là mảng các ghế đã chọn, mỗi ghế có giá: seat.gia
   * reduce được dùng để cộng dồn giá tiền
   * sum là tổng tích lũy qua từng lần lặp
   * seat là phần tử hiện tại trong mảng
   */
  const totalPrice = selectedSeats.reduce(
    (sum, seat) => sum + seat.gia || 0,
    0 // giá trị khởi tạo ban đầu
  );

  // Render danh sách ghế đã chọn
  const renderSelectedSeats = () => {
    if (selectedSeats.length === 0)
      return (
        <p className="text-sm text-gray-300 text-center">Vui lòng chọn ghế</p>
      );
    return (
      <ul className="text-sm">
        {selectedSeats.map((seat) => (
          <li
            key={seat.soGhe}
            className="flex justify-between border-b border-gray-700 py-1"
          >
            <span>Ghế {seat.soGhe}</span>
            {/* toLocaleString => Format số theo locale - thêm dấu phẩy */}
            <span>{seat.gia.toLocaleString()} đ</span>
          </li>
        ))}
      </ul>
    );
  };

  const renderTotalPrice = () => {
    return (
      <div className="flex justify-between mt-3 font-semibold">
        <span>Tổng tiền:</span>
        <p>{totalPrice.toLocaleString()} đ</p>
      </div>
    );
  };

  // Initial dispatch để gọi reducer confirm booking
  const dispatch = useDispatch();
  const handleConfirm = () => {
    // Vì danh sách ghế đã chọn nằm trong selected Seat nên không cần truyền dữ liệu nào vào nữa
    dispatch(confirmBooking());
  };

  return (
    <div
      className="
        w-full max-w-sm 
        bg-slate-900/70 
        text-white 
        rounded-xl 
        p-4 
        mt-4
        mx-auto
      "
    >
      <h2 className="text-lg font-bold mb-2 text-center">Booking Summary</h2>
      {renderSelectedSeats()}
      {renderTotalPrice()}

      <button
        onClick={handleConfirm}
        className="w-full mt-4 py-2 
    bg-green-500 hover:bg-green-600 
    text-white font-semibold 
    rounded-md
    disabled:bg-gray-500 disabled:cursor-not-allowed
  "
        disabled={selectedSeats.length === 0}
      >
        Confirm Booking
      </button>
    </div>
  );
}
