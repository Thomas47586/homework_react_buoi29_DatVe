import Seat from "./Seat/seat";

export default function SeatRow(props) {
  const { row } = props;

  // Render số cột ghế: 1, 2, 3, 4, 5
  const renderHederRow = () => {
    if (row.hang) return null; // Có hang A, B, C thì không render
    return (
      <div className="flex items-center gap-2">
        {row.danhSachGhe.map((seat) => (
          <div
            key={seat.soGhe}
            className="w-7 h-7 flex justify-center items-center m-1 font-bold"
          >
            {seat.soGhe}
          </div>
        ))}
      </div>
    );
  };

  // Render tên hàng ghế: A, B, C, D
  const renderHangGhe = () => {
    return <div className="w-8 font-bold">{row.hang}</div>;
  };

  // Render danh sách ghế theo hàng và truyền xuống Seat
  const renderDanhSachGhe = () => {
    if (!row.hang) return null;
    // loại bỏ row[0] vì là header

    return (
      <div style={{ display: "flex" }}>
        {row.danhSachGhe.map((seat) => {
          return <Seat key={seat.soGhe} seat={seat} />;
        })}
      </div>
    );
  };

  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {renderHangGhe()}
      {renderHederRow()}
      {renderDanhSachGhe()}
    </div>
  );
}
