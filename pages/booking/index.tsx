import BookingForm from "@/components/booking/BookingForm";
import OrderSummary from "@/components/booking/OrderSummary";
import { Separator } from "@/components/ui/separator";
import { useBooking } from "@/context/BookingContext";
import { useRouter } from "next/router";

export default function BookingPage() {
  const router = useRouter();
  const {bookingData} = useBooking();

  if (!bookingData){
    return (
      <div className="flex flex-col items-center justify-center p-8">
        <p>No booking data available. Kindly select booking dates first.</p>
        <button
          className="mt-4 bg-green-700 text-white py-2 px-4 rounded-md w-32 cursor-pointer"
          onClick={() => router.push("/")}
        >
          Home Page
        </button>
      </div>
    );
  }

  return (

    <div className="container mx-auto p-6">
      <div className="flex flex-col-reverse gap-8 md:flex-row">
        <div className="md:flex-2/3">
            <BookingForm />
        </div>
        <div className="md:hidden">
            <Separator/>
        </div>
        <div className="md:flex-1/3">
            <OrderSummary bookingDetails={bookingData} />
        </div>
      </div>
    </div>
  );
}