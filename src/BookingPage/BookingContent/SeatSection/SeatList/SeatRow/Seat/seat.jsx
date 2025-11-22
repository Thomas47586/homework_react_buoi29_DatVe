import { useDispatch, useSelector } from "react-redux";
import { setChonGhe } from "../../../../../bookingSlice";

export default function Seat(props) {
  // Lấy seat từ Seat row
  const { seat } = props;
  // Khởi tạo dispatch để gửi data lên Store
  const dispatch = useDispatch();

  // Lấy danh sách ghế đang chọn xuống
  const selectedSeat = useSelector(
    (state) => state.bookingReducer.selectedSeats
  );

  const handleChonGhe = () => {
    // truyền dữ liệu seat thông qua action setChonGhe bằng dispatch của redux
    dispatch(setChonGhe(seat));
  };

  // Check ghế đang được chọn
  const isSelected = selectedSeat.some((s) => s.soGhe === seat.soGhe);

  // Render màu ghế
  const getSeatColor = () => {
    if (seat.daDat) return "bg-red-500 cursor-not-allowed"; // đã đặt -> đỏ
    if (isSelected) return "bg-green-500";
    return "bg-white";
  };

  return (
    <div
      onClick={handleChonGhe}
      className={`
        w-9 h-9 
        border-2 border-orange-400 
        rounded-md 
        flex items-center justify-center 
        m-1 
        cursor-pointer 
        font-bold text-xs
        ${seat.daDat ? "border-gray-500" : "border-orange-400"}
        ${getSeatColor()}
        `}
    >
      {/* {renderSeat()} */}
    </div>
  );
}
