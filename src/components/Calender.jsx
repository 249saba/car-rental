import React, { useState, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import solar_calendar from "../assets/solar_calendar-bold.png";
import { useNavigate } from "react-router-dom";

export default function AvailabilityCalendar() {
  const [rentalDate, setRentalDate] = useState(null);
  const [returnDate, setReturnDate] = useState(null);
  const rental_dateRef = useRef(null);
  const return_dateRef = useRef(null);
  const navigate = useNavigate();

  return (
    <div className="sm:mt-40 lg:mt-0 p-6 bg-white flex flex-col gap-2 font-poppins lg:px-10">
      <div className="flex items-start  mb-4 ">
        <h2 className="text-2xl font-bold font-inter ">
          Select date for renting the car
        </h2>
      </div>
      <div
        className="flex items-center justify-between border border-gray-300 rounded-[12px] h-[50px] px-3   text-sm relative"
        style={{ backgroundColor: "rgba(25, 26, 21, 0.1)" }}
      >
        <div className="text-black whitespace-nowrap w-1/2 ml-3">
          {return_dateRef ? (
            <DatePicker
              selected={rentalDate}
              onChange={(date) => setRentalDate(date)}
              dateFormat="dd/MM/yyyy"
              placeholderText="Pickup Date"
              className="outline-none text-sm bg-transparent w-full "
              ref={rental_dateRef}
              onClick={() => rental_dateRef.current?.setFocus()}
            />
          ) : (
            ""
          )}
        </div>
        <div className="flex items-center justify-center gap-10">
          {/* <DatePicker
              selected={rentalDate}
              onChange={(date) => setRentalDate(date)}
              dateFormat="dd/MM/yyyy"
           
              className="outline-none text-sm  w-20 bg-transparent  "
              ref={rental_dateRef}
              onClick={() => rental_dateRef.current?.setFocus()}
            /> */}

          <img
            className="text-black  cursor-pointer w-5 h-5"
            src={solar_calendar}
            onClick={() => rental_dateRef.current?.setFocus()}
          />
        </div>
      </div>

      <div
        className="flex items-center justify-between border border-gray-300 rounded-[12px] h-[50px] px-3 bg-white text-sm relative"
        style={{ backgroundColor: "rgba(25, 26, 21, 0.1)" }}
      >
        <div className="text-black whitespace-nowrap w-1/2 ml-3">
          {return_dateRef ? (
            <DatePicker
              selected={returnDate}
              onChange={(date) => setReturnDate(date)}
              dateFormat="dd/MM/yyyy"
              placeholderText=" Drop-off Date"
              className="outline-none text-sm bg-transparent w-full "
              ref={return_dateRef}
            />
          ) : (
            ""
          )}
        </div>
        <></>

        <div className="flex items-center justify-center gap-10 ">
          {/* <DatePicker
              selected={returnDate}
              onChange={(date) => setReturnDate(date)}
              dateFormat="dd/MM/yyyy"
           
              className="outline-none text-sm bg-transparent w-full "
              ref={return_dateRef}
            /> */}
          <img
            className="text-black  cursor-pointer w-5 h-5"
            src={solar_calendar}
            onClick={() => return_dateRef.current?.setFocus()}
          />
        </div>
      </div>

      <div className="w-full mt-6  flex items-center justify-center flex-col">
        <button
          className="sm:w-full lg:w-2/3 bg-[#303030] text-white py-3 font-medium rounded-[12px]"
          onClick={() => {
            navigate("/BookingSummary");
          }}
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
