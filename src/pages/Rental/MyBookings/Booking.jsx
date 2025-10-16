import React, { use, useEffect, useState } from "react";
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
import { Link, useNavigate, useParams } from "react-router-dom";

const bookingsData = {
  active: [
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
      status: "Active",
      image: v3,
    },
    {
      brand: "Ferrari",
      type: "Sedan",
      transmission: "Automatic",
      status: "Active",
      image: v4,
    },
    {
      brand: "Porsche",
      type: "Sedan",
      transmission: "Manual",
      status: "Active",
      image: v5,
    },
  ],
  complete: [
    {
      brand: "Audi",
      type: "Sedan",
      transmission: "Automatic",
      status: "Completed",
      image: v6,
    },
    {
      brand: "Toyota",
      type: "Sedan",
      transmission: "Automatic",
      status: "Completed",
      image: v2,
    },
  ],
  canceled: [
    {
      brand: "BMW",
      type: "Sedan",
      transmission: "Automatic",
      status: "Canceled",
      image: v3,
    },
    {
      brand: "Hyundai",
      type: "Sedan",
      transmission: "Automatic",
      status: "Canceled",
      image: v4,
    },
  ],
};

const BookingCard = ({ brand, type, transmission, status, image }) => (
  <>
    <div className="flex flex-row justify-between w-full lg:h-[170px] items-center  my-10 font-poppins border border-[#A9A9A9] sm:p-2 lg:px-7 lg:py-5 rounded-[15px] ">
      <div className="flex sm:w-[40%] lg:w-[80%]  items-center justify-between sm:gap-2 lg:gap-10 ">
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
          className="sm:w-[150px] sm:block lg:hidden sm:h-[150px] lg:w-[400px] lg:h-[180px] object-contain "
        />
        <div className="flex flex-col items-start sm:gap-2 lg:gap-5 justify-between text-left  w-full">
          <div className="flex flex-col gap-1 text-left   ">
            <div className="flex flex-row  items-center sm:gap-1 lg:gap-10">
              {" "}
              <h3 className="sm:text-base lg:text-lg font-semibold  w-[100px]">
                {brand}
              </h3>{" "}
              {status && (
                <div
                  className={`sm:text-[10px] lg:text-[10px] font-semibold flex items-center justify-center  lg:px-2 rounded-[4px] ${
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
            <div className="flex sm:flex-row lg:flex-col items-start gap-1">
              <img src={gear_shift} className="w-5 h-5" />
              <p className="sm:text-[12px] lg:text-sm text-[#00000099]">
                {transmission}
              </p>
            </div>
          </div>

          <div className="flex sm:flex-col  lg:flex-row  sm:items-start lg:items-center sm:gap-2 lg:gap-3 sm:text-[10px] lg:text-sm text-[#00000099] ">
            <div className="flex items-center  gap-1 whitespace-nowrap">
              <img src={g17} className="w-5 h-5" />
              PB 95
            </div>
            <div className="flex items-center gap-1 whitespace-nowrap">
              <img src={air_conditioned} className="w-5 h-5" />
              Air Conditioner
            </div>
          </div>
        </div>
      </div>

      <div className="flex  flex-col items-end justify-between  gap-8">
        <div className="flex flex-col">
          <p className="font-semibold sm:text-sm lg:text-lg ">$25</p>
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

const BookingSection = ({ title, data }) => (
  <div className="max-w-full sm:px-2">
    {data.map((car, index) => (
      <BookingCard key={index} {...car} />
    ))}
  </div>
);

const BookingModule = () => {
  const [isActive, setIsActive] = useState("");
  const tabs = ["Active Bookings", "Completed Bookings", "Canceled Bookings"];
  const brands = [brand_Logo, Logo_1, Logo_2, Logo_3, Logo_4, Logo_5];
  let { status } = useParams();
 const navigate=useNavigate()
  useEffect(() => {
    if (status == "Active") {
      setIsActive("Active Bookings");
    } else if (status == "completed") {
      setIsActive("Completed Bookings");
    } else if (status == "canceled") {
      setIsActive("Canceled Bookings");
    }
  }, []);
  const handleData = (item) => {
    setIsActive(item);
  
    if (item == "Active Bookings")
     {  navigate("/Booking/Active");
       return (
        <BookingSection title="Active Bookings" data={bookingsData.active} />
      );}
    
       
    if (item == "Completed Bookings")
    {
         navigate("/Booking/completed");
      return (
        <BookingSection
          title="Completed Bookings"
          data={bookingsData.complete}
        />
      );
     
    }

    if (item == "Canceled Bookings")
    {
       navigate("/Booking/canceled");
  return (
        <BookingSection
          title="Canceled Bookings"
          data={bookingsData.canceled}
        />
      );
       
    }
    
  };
  return (
    <div className="w-full font-poppins  sm:mt-20 lg:mt-40 flex flex-col gap-5 lg:px-20">
      <div className="flex lg:items-center lg:justify-center sm:px-4 sm:gap-2 lg:gap-20 sm:overflow-scroll lg:overflow-hidden whitespace-nowrap">
        {tabs?.map((item) => (
          <button
            className={` font-bold sm:text-xs p-2 lg:text-xl  sm:w-[250px] lg:w-[250px] ${
              isActive == item
                ? "bg-[#303030] text-[#FFFFFF]"
                : "text-[#303030]"
            }`}
            onClick={() => {
              handleData(item);
            }}
          >
            {item}
          </button>
        ))}
      </div>
      {isActive === "Active Bookings" && (
        <BookingSection title="Active Bookings" data={bookingsData.active} />
      )}
      {isActive === "Completed Bookings" && (
        <BookingSection
          title="Completed Bookings"
          data={bookingsData.complete}
        />
      )}
      {isActive === "Canceled Bookings" && (
        <BookingSection
          title="Canceled Bookings"
          data={bookingsData.canceled}
        />
      )}
      <div className="flex sm:overflow-scroll lg:overflow-hidden lg:justify-center my-16  lg:items-center sm:gap-10 lg:gap-28">
        {brands?.map((src, index) => (
          <img
            key={index}
            src={src}
            alt="brand"
            className="h-9 w-auto sm:max-w-[40px] lg:max-w-[140px] object-contain"
          />
        ))}
      </div>
    </div>
  );
};

export default BookingModule;
