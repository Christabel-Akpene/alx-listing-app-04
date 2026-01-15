import { createContext, ReactNode, useContext, useState } from "react";

interface BookingData {
    checkIn: string,
    days: number,
    price: number,
    image: string,
    propertyName: string,
}

interface BookingContextType{
    bookingData: BookingData | null;
    setBookingData: (data: BookingData) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({children}: {children: ReactNode}) => {
    const [bookingData, setBookingData] = useState<BookingData| null>(null);
    
    return (
        <BookingContext.Provider value={{bookingData, setBookingData}}>
            {children}
        </BookingContext.Provider>
    )
}

export const useBooking = () => {
    const context = useContext(BookingContext);

    if (!context){
        throw new Error("Use Booking must be used within a BookingProvider");
    }
    return context;
}