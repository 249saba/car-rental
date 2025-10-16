import React, { useState, useRef, use } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaChevronDown, FaRegCalendarAlt } from "react-icons/fa";
import BenefitsSection from "../../../components/BenefitsSection";
import ct1 from "../../../assets/ct1.png";
import ct2 from "../../../assets/ct2.png";
import ct3 from "../../../assets/ct3.png";
import ct4 from "../../../assets/ct4.png";
import ct5 from "../../../assets/ct5.png";
import hero_bg from "../../../assets/hero_bg.png";
import CarGrid from "../../../components/CarGrid";
import { useNavigate } from "react-router-dom";
import CustomerCarGrid from "../../../components/CustomerCarGrid";
import BookingModule from "../MyBookings/MyBookings";

const carTypes = [
  { img: ct1, label: "Mercedes Benz" },
  { img: ct2, label: "Audi" },
  { img: ct3, label: "Kia" },
  { img: ct4, label: "Toyota" },
  { img: ct5, label: "Ford" },
];
const locations = ["Lagos", "Abuja", "Port Harcourt", "Enugu", "Ibadan"];
const SetLocationDropdown = ({ onClose, onConfirm }) => {
  const [locationInput, setLocationInput] = useState("");

  return (
    <div className="absolute top-full mt-2 left-0 w-full bg-white p-4 rounded-[20px] shadow-xl z-30">
      <h3 className="text-lg font-semibold mb-2">Set Your Location</h3>
      <input
        type="text"
        placeholder="Search Location"
        value={locationInput}
        onChange={(e) => setLocationInput(e.target.value)}
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm mb-3 outline-none"
      />
      <button
        className="w-full bg-black text-white rounded-md py-2 font-semibold"
        onClick={() => {
          onConfirm(locationInput);
          onClose();
        }}
      >
        Confirm Location
      </button>
    </div>
  );
};

function CustomerHome() {
  const [rentalDate, setRentalDate] = useState(null);
  const [returnDate, setReturnDate] = useState(null);
  const [carType, setCarType] = useState({ label: "Car type", img: "" });
  const [pickup, setPickup] = useState("Set Your location");
  const [dropoff, setDropoff] = useState("Drop-off location");

  const [openDropdown, setOpenDropdown] = useState(null);
  const navigate = useNavigate();
  const rental_dateRef = useRef(null);
  const return_dateRef = useRef(null);
  const handleSelect = (setter, value) => {
    setter(value);
    setOpenDropdown(null);
  };
  return (
    <>
      <div className="relative top-20  flex sm:flex-col lg:flex-row lg:min-h-screen items-center    gap-5 sm:m-2 lg:m-10 sm:p-3 lg:p-20  lg:bg-[#1F1F1F] sm:rounded-[10px] lg:rounded-[30px] text-white overflow-hidden">
      <div className="space-y-5 z-20 sm:hidden lg:block sm:w-full lg:w-1/2   rounded-[10px]">
          <h1 className="sm:text-lg lg:text-5xl font-bold leading-tight">
            Experience the road 
          </h1>
          <h1 className="sm:text-lg lg:text-5xl font-bold leading-tight">
           like never before
          </h1>
          <p className="text-sm text-[#FFFFFF] w-[80%] ">
            Navigate with intelligent routes, real-time alerts, and seamless
            entertainment. Experience the road, reimagined
          </p>
     
          <button
            className="sm:bg-[#FF9E0C] cursor-pointer w-[150px] lg:bg-white sm:text-[#FFFFFF] lg:text-black font-semibold px-5 py-2 rounded-[12px] "
            onClick={() => {
              navigate("/ViewAllCars");
            }}
          >
            List your Cars          </button>
    
       
        </div>
        <div className="space-y-5 z-20 sm:w-full sm:bg-[#1F1F1F] sm:block lg:hidden  rounded-[10px]">
          <h1 className="sm:text-lg lg:text-4xl p-4 font-bold leading-tight">
            Experience the road like never before
          </h1>
          <p className="text-sm text-[#FFFFFF] px-4 sm:w-full lg:w-2/3">
            Navigate with intelligent routes, real-time alerts, and seamless
            entertainment. Experience the road, reimagined
          </p>

          <div className="flex pl-4 items-center justify-between">
          <button
            className="bg-[#FFFFFF] w-[180px] cursor-pointer  text-black font-semibold  py-2 rounded-[12px] shadow-md hover:shadow-lg "
            onClick={() => {
              navigate("/ViewAllCars");
            }}
          >
            List Your Cars
          </button>
            <div className=" z-20 relative right-0">
                            <img
                              src={hero_bg}
                              alt="hero background"
                              className="sm:h-[100px] relative -right-5 lg:min-h-screen object-contain object-right"
                            />
                          </div>
          </div>
          
            
        </div>
        <div className="absolute sm:-right-0 min-h-screen pointer-events-none  lg:-right-[35%]  z-20 sm:hidden lg:flex   flex items-end justify-end">
          <img
            src={hero_bg}
            alt="hero background"
            className="sm:h-[100px] lg:min-h-screen w-full object-contain object-right pointer-events-none"
          />
        </div>
        {/* <div className="relative sm:-right-0 pointer-events-none  lg:-right-96  z-20 sm:bottom-2   sm:flex lg:hidden items-end justify-end">
          <img
            src={hero_bg}
            alt="hero background"
            className="sm:h-[100px] lg:min-h-screen object-contain object-right pointer-events-none"
          />
        </div> */}
     
     
      </div>
   
      <CustomerCarGrid heading="My Cars" />
      <BookingModule heading="My Bookings"/>
    </>
  );
}

export default CustomerHome;
