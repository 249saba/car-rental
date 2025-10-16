import React from 'react';
import booking_circle from "../../../assets/booking_circle.png"
import { useNavigate } from 'react-router-dom';

const BookingConfirmation = () => {
  const navigate=useNavigate()
  return (
    <div className=" bg-white flex flex-col font-poppins  justify-center items-center px-4 sm:mt-28 lg:mt-40">

        <div className=" p-4">
          <img src={booking_circle} className="" />
        </div>
  

      {/* Title */}
      <h1 className="sm:text-[30px] lg:text-[35px] font-bold font-inter text-[#191A15] mb-2 text-center">Booking Completed</h1>
      <p className="sm:text-xs lg:text-sm text-[#191A15] text-center mb-6 sm:w-full lg:w-1/2 sm:px-2 lg:px-14">
        Your booking has been successfully processed. Please keep this confirmation for your records, and have a safe trip
      </p>

      {/* Booking Details Box */}
      <div className="border rounded-md whitespace-nowrap sm:my-0 lg:my-14 sm:text-xs lg:text-base sm:w-full  lg:w-1/2 sm:p-1 sm:pt-2 lg:px-10 mb-6 grid grid-cols-2 items-center  justify-center" style={{BorderColor:"rgba(166, 166, 166, 0.66)"}}>
        <div className="flex   my-2">
          <span className="font-semibold ">Car Name:</span>
          <span>&nbsp; Mercedes SL 63</span>
        </div>
        <div className="flex   my-2">
          <span className="font-semibold pl-5">Total days:</span>
          <span>&nbsp;4 </span>
        </div>
        <div className="flex   my-2">
          <span className="font-semibold">Total Amount:</span>
          <span>&nbsp;$400</span>
        </div>
       
        <div className="flex ">
          <span className="font-semibold pl-5">Date:</span>
          <span>&nbsp;Dec 24, 2025</span>
        </div>
      </div>

      {/* Button */}
      <button className="bg-[#303030] text-white my-14  px-6 py-3 rounded-[12px] font-semibold sm:w-full lg:w-1/2 hover:opacity-90 transition" onClick={()=>{navigate("/Booking/Active")}}>
        View My Bookings
      </button>
    </div>
  );
};

export default BookingConfirmation;
