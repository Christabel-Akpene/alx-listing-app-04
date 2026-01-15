import { useState } from "react";
import axios from "axios";
import CancellationPolicy from "./Policy";

  const initialFormState = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  };

const BookingForm = () => {
  const [formData, setFormData] = useState(initialFormState);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFormSubmission = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await axios.post("/api/bookings", formData, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      alert(response.data.message);
      setFormData(initialFormState);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div className="bg-white md:p-6">
      <h2 className="text-xl font-semibold">Contact Detail</h2>

      <form onSubmit={handleFormSubmission}>
        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label>First Name</label>
            <input
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              type="text"
              className="border p-2 w-full mt-2"
            />
          </div>
          <div>
            <label>Last Name</label>
            <input
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              type="text"
              className="border p-2 w-full mt-2"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label>Email</label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
              className="border p-2 w-full mt-2"
            />
          </div>
          <div>
            <label>Phone Number</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              type="text"
              className="border p-2 w-full mt-2"
            />
          </div>
        </div>

        {/* Payment Information */}
        <h2 className="text-xl font-semibold mt-6">Pay with</h2>

        <div className="mt-4">
          <label>Card Number</label>
          <input
            name="cardNumber"
            value={formData.cardNumber}
            onChange={handleChange}
            type="text"
            className="border p-2 w-full mt-2"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label>Expiration Date</label>
            <input
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              type="text"
              className="border p-2 w-full mt-2"
            />
          </div>
          <div>
            <label>CVV</label>
            <input
              name="cvv"
              value={formData.cvv}
              onChange={handleChange}
              type="text"
              className="border p-2 w-full mt-2"
            />
          </div>
        </div>

        {/* Billing Address */}
        <h2 className="text-xl font-semibold mt-6">Billing Address</h2>

        <div className="mt-4">
          <label>Street Address</label>
          <input
            name="street"
            value={formData.street}
            onChange={handleChange}
            type="text"
            className="border p-2 w-full mt-2"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label>City</label>
            <input
              name="city"
              value={formData.city}
              onChange={handleChange}
              type="text"
              className="border p-2 w-full mt-2"
            />
          </div>
          <div>
            <label>State</label>
            <input
              name="state"
              value={formData.state}
              onChange={handleChange}
              type="text"
              className="border p-2 w-full mt-2"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label>Zip Code</label>
            <input
              name="zip"
              value={formData.zip}
              onChange={handleChange}
              type="text"
              className="border p-2 w-full mt-2"
            />
          </div>
          <div>
            <label>Country</label>
            <input
              name="country"
              value={formData.country}
              onChange={handleChange}
              type="text"
              className="border p-2 w-full mt-2"
            />
          </div>
        </div>

        <CancellationPolicy />

        <button
          type="submit"
          className="mt-6 bg-green-500 text-white py-2 px-4 rounded-md w-full md:w-40 cursor-pointer"
        >
          Confirm & Pay
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
