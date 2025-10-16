import React from "react";
import car_2 from "../../../assets/car (2).png";
import car_5 from "../../../assets/image (5).png";
import car_6 from "../../../assets/image (6).png";
import car_7 from "../../../assets/image (7).png";
import mastercard_logo from "../../../assets/mastercard-logo 1.png";
import { useNavigate } from "react-router-dom";
const BookingSummaryWithPayment = () => {
  const navigate=useNavigate()
  return (
    <>
    <div className="max-w-5xl mx-auto sm:p-3 lg:p-6 space-y-10 font-poppins sm:mt-20 lg:mt-40">
   
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

        <div>
          <h2 className="text-2xl font-bold mb-2">Mercedes</h2>
          <p className="text-xl font-semibold text-black mb-4">
            $25 <span className="text-gray-500 text-sm">/ day</span>
          </p>
          <img
            src={car_2}
            alt="car"
            className="w-[90%] object-contain h-[250px]"
          />
          <div className="flex gap-5 mt-4">
            <img
              src={car_5}
              className="w-24 h-24 rounded-md object-cover"
              alt="thumb"
            />
            <img
              src={car_6}
              className="w-24 h-24 rounded-md object-cover"
              alt="thumb"
            />
            <img
              src={car_7}
              className="w-24 h-24 rounded-md object-cover"
              alt="thumb"
            />
          </div>
        </div>

        {/* Summary Info */}
        <div className="bg-white sm:p-2 lg:p-6  space-y-4 text-sm sm:rounded-[10px] lg:rounded-[21px] border-2 border-[#F0F0F0]">
          <div className="flex justify-between">
            <span className="text-[#00000080] font-normal sm:text-[15px]  lg:text-lg">Car</span>
            <span className="font-medium sm:text-[15px]  lg:text-lg text-[#000000]">
              Mercedes SL 63
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#00000080] font-normal sm:text-[15px]  lg:text-lg">
              Total days
            </span>
            <span className="font-medium sm:text-[15px]  lg:text-lg text-[#000000]">4</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#00000080] font-normal sm:text-[15px]  lg:text-lg">
              Price per day
            </span>
            <span className="font-medium sm:text-[15px]  lg:text-lg text-[#000000]">$100</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#00000080] font-normal sm:text-[15px]  lg:text-lg">
              Hosted By
            </span>
            <span className="font-medium sm:text-[15px]  lg:text-lg text-[#000000]">
              Jenny Wilson
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#00000080] font-normal sm:text-[15px]  lg:text-lg">
              Pick up date
            </span>
            <span className="font-medium sm:text-[15px]  lg:text-lg text-[#000000]">
              Dec 24, 2025
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#00000080] font-normal sm:text-[15px]  lg:text-lg">
              Drop off date
            </span>
            <span className="font-medium sm:text-[15px]  lg:text-lg text-[#000000]">
              Dec 24, 2025
            </span>
          </div>
          <div className="flex justify-between border-t-[2px]  pt-3  ">
            <span className="font-normal text-[#00000080] sm:text-[15px]  lg:text-lg">Total</span>
            <span className="font-bold sm:text-[15px]  lg:text-lg">$400</span>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t">
        <h3 className="text-xl font-bold mb-6 font-inter ">Pay Now</h3>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 border rounded-md  focus:outline-none"
            style={{
              backgroundColor: "rgba(48, 48, 48, 0.10)",
              color: "rgba(0, 0, 0,0.33)",
            }}
          />
          <div className="relative flex items-center justify-center gap-2">
            <img src={mastercard_logo} className=" absolute left-2 w-10 h-10" />
            <input
              type="text"
              placeholder="Enter Your Card Details"
              className="w-full p-4 pl-14 border rounded-md   focus:outline-none"
              style={{
                backgroundColor: "rgba(48, 48, 48, 0.10)",
                color: "rgba(0, 0, 0,0.33)",
              }}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Expiry Date"
              className="w-full p-4 border rounded-md  focus:outline-none"
              style={{
                backgroundColor: "rgba(48, 48, 48, 0.10)",
                color: "rgba(0, 0, 0,0.33)",
              }}
            />
            <input
              type="text"
              placeholder="CVV"
              className="w-full p-4 border rounded-md  focus:outline-none"
              style={{
                backgroundColor: "rgba(48, 48, 48, 0.10)",
                color: "rgba(0, 0, 0,0.33)",
              }}
            />
          </div>
          <div className="flex items-center justify-center mt-10 w-full">
            <button
              // type="submit"
              className="sm:w-full lg:w-1/2 mt-14 text-xl bg-[#303030] text-white h-[50px] py-3 rounded-[12px] font-bold hover:bg-gray-800 transition"
              onClick={(e)=>{e.preventDefault(); navigate("/ConfirmBooking")}}
            >
              Pay Now
            </button>
          </div>
        </form>
      </div>
    </div>
    </>
  );
};

export default BookingSummaryWithPayment;
