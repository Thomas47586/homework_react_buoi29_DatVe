import React from "react";

export default function SeatLegend() {
  return (
    <div className="flex gap-6 justify-center my-4">
      {/* Ghế đã chọn */}
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-green-500 rounded-md border"></div>
        <span className="text-sm">Đang chọn</span>
      </div>

      {/* Ghế đã đặt */}
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-red-500 rounded-md border"></div>
        <span className="text-sm">Đã đặt</span>
      </div>

      {/* Ghế còn trống */}
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-white border-2 border-orange-400 rounded-md"></div>
        <span className="text-sm">Còn trống</span>
      </div>
    </div>
  );
}
