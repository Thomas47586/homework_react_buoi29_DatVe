// useSelector dùng để lấy data từ Store xuống để sử dụng
import { useSelector } from "react-redux";
import SeatRow from "./SeatRow/seatRow";

export default function SeatList() {
  // state đại diện cho toàn bộ Store của project
  // State.bookingReducer => Lấy ra bookingReducer => Lúc này nó là một cái object được khởi tạo ở initial trong bookingSlice.
  // Trong initialState chứa chairList: data => Lấy data bằng cách state.bookingReducer.chairList
  const chairList = useSelector((state) => state.bookingReducer.chairList);
  // console.log(chairList);

  const rowChair = () => {
    return chairList.map((row) => <SeatRow key={row.hang} row={row} />);
  };
  // return <div>{rowChair()}</div>;
  return (
    <div className="w-full flex justify-center">
      <div className="flex flex-col items-center">{rowChair()}</div>
    </div>
  );
}
