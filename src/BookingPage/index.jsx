import Header from "./_component/BookingHeader/header";
import ScreenLabel from "./_component/ScreenLabel/screenLabel";
import BookingContent from "./BookingContent/bookingContent";
import BookingSummary from "./BookingContent/BookingSummary/bookingSummary";

export default function BookingPage() {
  return (
    <div>
      <Header />
      <BookingContent />
      <ScreenLabel />
      <BookingSummary />
    </div>
  );
}
