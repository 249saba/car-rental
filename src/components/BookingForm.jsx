import { useState } from "react";
import { FaChevronDown, FaRegCalendarAlt } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const carTypes = ["Mercedes Benz", "Audi", "Kia", "Toyota", "Ford"];
const locations = ["Lagos", "Abuja", "Port Harcourt", "Enugu", "Ibadan"];

export default function BookingForm() {
  const [carType, setCarType] = useState("Select car type");
  const [pickup, setPickup] = useState("Add pickup location");
  const [dropoff, setDropoff] = useState("Drop-off location");

  const [rentalDate, setRentalDate] = useState(null);
  const [returnDate, setReturnDate] = useState(null);

  const [openDropdown, setOpenDropdown] = useState(null);

  const handleSelect = (setter, value) => {
    setter(value);
    setOpenDropdown(null);
  };

  return (
    <div className="w-[320px] bg-white rounded-[20px] p-6 shadow-lg space-y-4 text-black z-50">
      <h2 className="text-xl font-bold text-center">Book your car</h2>

      {/* Car Type Dropdown */}
      <div className="relative">
        <button
          onClick={() => setOpenDropdown(openDropdown === "car" ? null : "car")}
          className="w-full h-10 px-3 border border-gray-300 rounded-md flex justify-between items-center text-left text-sm bg-white"
        >
          <span>{carType}</span>
          <FaChevronDown size={14} className="text-gray-500" />
        </button>
        {openDropdown === "car" && (
          <div className="absolute z-30 w-full mt-2 bg-white border border-gray-300 rounded-md shadow-lg">
            {carTypes.map((item) => (
              <div
                key={item}
                onClick={() => handleSelect(setCarType, item)}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
              >
                {item}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pickup Location Dropdown */}
      <div className="relative">
        <button
          onClick={() =>
            setOpenDropdown(openDropdown === "pickup" ? null : "pickup")
          }
          className="w-full h-10 px-3 border border-gray-300 rounded-md flex justify-between items-center text-left text-sm bg-white"
        >
          <span>{pickup}</span>
          <FaChevronDown size={14} className="text-gray-500" />
        </button>
        {openDropdown === "pickup" && (
          <div className="absolute z-30 w-full mt-2 bg-white border border-gray-300 rounded-md shadow-lg">
            {locations.map((location) => (
              <div
                key={location}
                onClick={() => handleSelect(setPickup, location)}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
              >
                {location}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Drop-off Location Dropdown */}
      <div className="relative">
        <button
          onClick={() =>
            setOpenDropdown(openDropdown === "dropoff" ? null : "dropoff")
          }
          className="w-full h-10 px-3 border border-gray-300 rounded-md flex justify-between items-center text-left text-sm bg-white"
        >
          <span>{dropoff}</span>
          <FaChevronDown size={14} className="text-gray-500" />
        </button>
        {openDropdown === "dropoff" && (
          <div className="absolute z-30 w-full mt-2 bg-white border border-gray-300 rounded-md shadow-lg">
            {locations.map((location) => (
              <div
                key={location}
                onClick={() => handleSelect(setDropoff, location)}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
              >
                {location}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Rental Date Picker */}
      <div className="flex items-center justify-between border border-gray-300 rounded-md h-10 px-3 bg-white text-sm relative">
        <label className="text-black mr-2 whitespace-nowrap w-1/2">
          Rental date
        </label>
        <DatePicker
          selected={rentalDate}
          onChange={(date) => setRentalDate(date)}
          dateFormat="dd/MM/yyyy"
          placeholderText="Select date"
          className="outline-none text-sm bg-transparent w-20"
        />
        <FaRegCalendarAlt className="text-black ml-2" size={15} />
      </div>

      {/* Return Date Picker */}
      <div className="flex items-center justify-between border border-gray-300 rounded-md h-10 px-3 bg-white text-sm relative">
        <label className="text-black mr-2 whitespace-nowrap w-1/2">
          Return date
        </label>
        <DatePicker
          selected={returnDate}
          onChange={(date) => setReturnDate(date)}
          dateFormat="dd/MM/yyyy"
          placeholderText="Select date"
          className="outline-none text-sm bg-transparent w-20"
        />
        <FaRegCalendarAlt className="text-black ml-2" size={15} />
      </div>

      <button className="w-full bg-[#303030] text-white font-semibold h-10 rounded-md hover:bg-gray-900 transition">
        Search Now
      </button>
    </div>
  );
}
