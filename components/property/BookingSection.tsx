import { useState } from "react";
import { Separator } from "../ui/separator";
import { useRouter } from "next/router";
import { useBooking } from "@/context/BookingContext";

const BookingSection: React.FC<{ price: number, image:string, propertyName: string }> = ({ price, image, propertyName }) => {
    const router = useRouter();
  const [checkIn, setCheckIn] = useState("");
  const [checkout, setCheckOut] = useState("");
  const { setBookingData } = useBooking();

  const bookedDays = (checkIn: string, checkout: string) => {
    if (checkIn && checkout) {
      const check_out = new Date(checkout);
      const check_in = new Date(checkIn);

      const diffDays =
        (check_out.getTime() - check_in.getTime()) / (1000 * 60 * 60 * 24);
      return diffDays;
    }
    return 0;
  };

  const days = bookedDays(checkIn, checkout);

  const onReserveClick = (checkIn:string, checkOut:string) => {
    if (checkIn && checkOut){
      setBookingData({days, price, image, checkIn, propertyName})
        router.push({
            pathname: "/booking"
        })
    }
  }

  return (
    <div className="bg-white p-6 shadow-md rounded-lg">
      <h3 className="text-xl font-semibold">${price}/night</h3>
      <div className="mt-4">
        <label className="semibold">Check-in</label>
        <input
          onChange={(e) => setCheckIn(e.target.value)}
          value={checkIn}
          type="date"
          className="border p-2 w-full mt-2"
          min={new Date().toISOString().split("T")[0]}
        />
      </div>
      <div className="mt-4">
        <label className="semibold">Check-out</label>
        <input
          onChange={(e) => setCheckOut(e.target.value)}
          value={checkout}
          type="date"
          className="border p-2 w-full mt-2"
          min={new Date().toISOString().split("T")[0]}
        />
      </div>

      {days > 0 && (
        <div className="my-4 flex flex-col space-y-2">
          <div className="flex justify-between">
            <p className="text-ring text-sm">
              ${price} * {days} nights
            </p>
            <p className="font-semibold">${price * days}</p>
          </div>
          <div className="flex justify-between">
            <p className="text-ring text-sm ">Weekly discounts</p>
            <p className="font-semibold">-$88</p>
          </div>
          <div className="flex justify-between mb-4">
            <p className="text-ring text-sm">Service fee</p>
            <p className="font-semibold">${33}</p>
          </div>
          <Separator />
          <div className="flex justify-between">
            <p className="text-ring text-sm">Total Payment</p>
            <p className="text-green-700 font-semibold">
              ${price * days - 88 + 33}
            </p>
          </div>
        </div>
      )}

      {/* Reserve button */}
      <button onClick={()=>onReserveClick(checkIn, checkout)} className="mt-4 bg-green-700 text-white py-2 px-4 rounded-md w-full cursor-pointer">
        Reserve now
      </button>
    </div>
  );
};

export default BookingSection;
