import React, { use, useState } from "react";
import v2 from "../../../assets/v2.png";
import v3 from "../../../assets/v3.png";
import v4 from "../../../assets/v4.png";
import v5 from "../../../assets/v5.png";
import v6 from "../../../assets/v6.png";
import gear_shift from "../../../assets/gear-shift.png";
import g17 from "../../../assets/g17.png";
import air_conditioned from "../../../assets/air_conditioned.png";
import brand_Logo from "../../../assets/brand_logo.png";
import Logo_1 from "../../../assets/Logo (1).png";
import Logo_2 from "../../../assets/Logo (2).png";
import Logo_3 from "../../../assets/Logo (3).png";
import Logo_4 from "../../../assets/Logo (4).png";
import Logo_5 from "../../../assets/Logo (5).png";
import arrow_right from "../../../assets/arrow-right (1).png";
import { Link, useNavigate } from "react-router-dom";

const bookingsData =  [
    {
      brand: "Mercedes",
      type: "Sedan",
      transmission: "Automatic",
      status: "Active",
      image: v2,
    },

    {
      brand: "Toyota",
      type: "Sedan",
      transmission: "Automatic",
      status: "Completed",
      image: v2,
    },


    {
      brand: "BMW",
      type: "Sedan",
      transmission: "Automatic",
      status: "Canceled",
      image: v3,
    },
  ];

const BookingCard = ({ brand, type, transmission, status, image }) => (
  <>
    <div className="flex flex-row justify-between lg:h-[170px] items-center sm:my-0 lg:my-5 font-worksans border border-[#A9A9A9] sm:px-1 sm:py-2 lg:px-7 lg:py-5 rounded-[15px]">
      <div className="flex sm:w-[40%] lg:w-[80%] items-center justify-between sm:gap-1 lg:gap-10 ">
      <div className="sm:hidden lg:block  lg:w-[450px]">
        <img
          src={image}
          alt={brand}
          className="sm:w-[100px] sm:h-[100px] lg:w-[400px] lg:h-[180px] object-contain "
        />
        </div>
        <img
          src={image}
          alt={brand}
          className="sm:w-[140px] sm:block lg:hidden sm:h-[150px] lg:w-[400px] lg:h-[180px] object-contain "
        />
   
        <div className="flex flex-col items-start sm:gap-2 lg:gap-4 justify-between text-left  w-full">
          <div className="flex flex-col gap-1 text-left justify-between  ">
            <div className="flex flex-row  items-center sm:gap-1 lg:gap-3">
              {" "}
              <h3 className="sm:text-base lg:text-lg font-semibold sm:w-[80px]  w-[100px]">
                {brand}
              </h3>{" "}
              {status && (
                <div
                  className={`sm:text-[10px] lg:text-[10px] font-semibold flex items-center justify-center sm:px-[2px] lg:px-2 rounded-[4px] ${
                    status === "Completed"
                      ? "bg-[#58CAFE] text-[#0A3653]"
                      : status === "Active"
                      ? "bg-[#D2FFBF] text-[#004C13]"
                      : "bg-[#FFE3E3] text-[#D82020]"
                  }`}
                >
                  {status}
                </div>
              )}
            </div>

            <p className="sm:text-[12px] lg:text-sm text-[#00000099]">{type}</p>
            <div className="flex sm:flex-row lg:flex-col items-start gap-2">
              <img src={gear_shift} className="w-5 h-5" />
              <p className="sm:text-[12px] lg:text-sm text-[#00000099]">
                {transmission}
              </p>
            </div>
          </div>

          <div className="flex sm:flex-col lg:flex-row  sm:items-start lg:items-center sm:gap-2 lg:gap-3 sm:text-[10px] lg:text-sm text-[#00000099] ">
            <div className="flex items-center justify-center gap-1 whitespace-nowrap">
              <img src={g17} className="w-5 h-5" />
              PB 95
            </div>
            <div className="flex items-center gap-1 whitespace-nowrap">
              <img
                src={air_conditioned}
                className="w-5 h-5"
              />
              Air Conditioner
            </div>
          </div>
        </div>
      </div>

      <div className="flex  flex-col items-end justify-between  gap-8">
        <div className="flex flex-col">
          <p className="font-semibold sm:text-sm lg:text-lg ">₦ 25</p>
          <p className="sm:text-[10px] lg:text-xs text-gray-400">per day</p>
        </div>
        <Link to={`/BookingDetails/${status}`}>
          {" "}
          <div className="mt-6 flex items-center justify-center font-inter px-2 py-2  lg:h-[40px] sm:w-[80px] lg:w-[150px]  bg-[#303030] text-white sm:text-[10px] lg:text-sm sm:rounded-[4px] lg:rounded-[12px] cursor-pointer">
            View Details
          </div>
        </Link>
      </div>
    </div>
  </>
);

const BookingSection = ({data }) => (
  <div className="max-w-full flex flex-col sm:gap-5 lg:gap-0 overflow-hidden sm:px-5 lg:px-10">
    {data.map((car, index) => (
      <BookingCard key={index} {...car} />
    ))}
  </div>
);

const BookingModule = ({heading}) => {
  const [isActive, setIsActive] = useState("Active Bookings");
  const tabs = ["Active Bookings", "Completed Bookings", "Canceled Bookings"];
  const brands = [brand_Logo, Logo_1, Logo_2, Logo_3, Logo_4, Logo_5];
  const navigate=useNavigate()
  const handleData = (item) => {
    setIsActive(item);

      return (
        <BookingSection title="Active Bookings" data={bookingsData} />
      );

  };
  return (
    <div className="w-full font-poppins overflow-hidden   mt-10 flex flex-col gap-5 ">
           <div className="flex justify-between items-center  sm:px-4 lg:px-10">
               <h2 className="sm:text-lg lg:text-4xl font-bold">
                 {heading}
               </h2>
               <button
                 className="sm:text-sm lg:text-lg font-bold flex items-center justify-center gap-1 hover:underline"
                 onClick={() => {
                   navigate("/Booking/Active");
                 }}
               >
                 View All <img src={arrow_right}/>
               </button>
             </div>
    
        <BookingSection data={bookingsData} />
  
 
        {/* <div className="flex  lg:justify-center sm:overflow-scroll lg:overflow-hidden  lg:items-center sm:gap-10 lg:gap-28">
        {brands?.map((src, index) => (
          <img
            key={index}
            src={src}
            alt="brand"
            className="h-9 w-auto sm:max-w-[40px] lg:max-w-[140px] object-contain"
          />
        ))}
      </div> */}
    </div>
  );
};

export default BookingModule;
