import SeatList from "./SeatSection/SeatList/seatList";
import SeatLegend from "./SeatSection/SeatLegend/seatLegend";

export default function BookingContent() {
  return (
    <div>
      <SeatLegend />
      <SeatList />
    </div>
  );
}
