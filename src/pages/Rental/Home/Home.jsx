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

function Home() {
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
      <div className="relative flex sm:flex-col lg:flex-row  top-20 justify-center gap-5 sm:m-2 lg:m-10 sm:p-3 lg:p-20 items-center lg:bg-[#1F1F1F] sm:rounded-[10px] lg:rounded-[30px] text-white overflow-visible">
        <div className="sm:hidden lg:block absolute inset-0 z-0 top-20">
          <img
            src={hero_bg}
            alt="hero background"
            className="w-full h-full object-contain object-right"
          />
        </div>

        <div className="space-y-5 z-20 sm:hidden lg:block    p-4 rounded-[10px]">
          <h1 className="sm:text-lg lg:text-4xl font-bold leading-tight">
            Experience the road like never before
          </h1>
          <p className="text-sm text-[#FFFFFF] sm:w-full lg:w-2/3">
            Navigate with intelligent routes, real-time alerts, and seamless
            entertainment. Experience the road, reimagined
          </p>
          <button
            className="bg-white text-black font-semibold px-5 py-2 rounded-[12px] shadow-md hover:shadow-lg transition"
            onClick={() => {
              navigate("/viewAll");
            }}
          >
            View all cars
          </button>
        </div>
        <div className="space-y-5 z-20 sm:w-full sm:bg-[#1F1F1F] py-4 sm:block lg:hidden  rounded-[10px]">
          <h1 className="sm:text-lg lg:text-4xl font-bold px-4 leading-tight">
            Experience the road like never before
          </h1>
          <p className="text-sm text-[#FFFFFF] sm:w-full px-4 lg:w-2/3">
            Navigate with intelligent routes, real-time alerts, and seamless
            entertainment. Experience the road, reimagined
          </p>
          <div className="flex pl-4 items-center justify-between">
          <button
            className="bg-white sm:text-[12px] w-[120px] text-black font-semibold  py-2 rounded-[12px] shadow-md hover:shadow-lg transition"
            onClick={() => {
              navigate("/viewAll");
            }}
          >
            View all cars
            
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
        <div className="bg-white z-20 text-black p-6 rounded-[20px] w-[320px] shadow-lg space-y-4">
          <h2 className="sm:text-[23px] lg:text-xl font-semibold text-center font-poppins">
            Book your car
          </h2>

          <div className="relative">
            <button
              onClick={() =>
                setOpenDropdown(openDropdown === "car" ? null : "car")
              }
              className="w-full h-10 px-3 border border-gray-300 rounded-md flex justify-between items-center text-left text-sm bg-white"
            >
              <span>{carType.label}</span>
              <FaChevronDown size={14} className="text-gray-500" />
            </button>

            {openDropdown === "car" && (
              <div className="absolute top-full left-0 z-30 w-full max-h-60 overflow-auto mt-2 p-4 bg-white border border-gray-300 rounded-md shadow-lg">
                {carTypes.map((item,index) => (
                  <div
                    key={index}
                    onClick={() => handleSelect(setCarType, item)}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm flex items-center gap-2"
                  >
                    <img
                      src={item?.img}
                      className="w-5 h-5"
                      alt={item?.label}
                    />
                    <span>{item?.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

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
              <div className="absolute top-full left-0 w-full z-30 mt-2">
                <SetLocationDropdown
                  onClose={() => setOpenDropdown(null)}
                  onConfirm={(value) => setPickup(value || "Set Your Location")}
                />
              </div>
            )}
          </div>

          {/* <div className="relative">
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
          </div> */}

          {/* <div className="flex items-center justify-between border border-gray-300 rounded-md h-10 px-3 bg-white text-sm relative">
            <label className="text-black mr-2 whitespace-nowrap w-1/2">
              Rental date
            </label>

            <DatePicker
              selected={rentalDate}
              onChange={(date) => setRentalDate(date)}
              dateFormat="dd/MM/yyyy"
              placeholderText="Select date"
              className="outline-none text-sm bg-transparent w-20"
              ref={rental_dateRef}
            />

            <FaRegCalendarAlt
              className="text-black ml-2 cursor-pointer"
              size={15}
              onClick={() => dateInputRef.current?.setFocus()}
            />
          </div>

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
              ref={return_dateRef}
            />
            <FaRegCalendarAlt
              className="text-black ml-2 cursor-pointer"
              size={15}
              onClick={() => return_dateRef.current?.setFocus()}
            />
          </div> */}

          <button
            className="w-full relative bg-[#303030] text-white font-semibold h-10 rounded-[12px] hover:bg-gray-900 transition"
            onClick={(e) => {
              e.preventDefault();
              navigate("/viewAll");
              target.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
          >
            Search Now
          </button>
   
        </div>
         
      </div>
      <BenefitsSection />
      <CarGrid heading="Choose the car that suits you" />
    </>
  );
}

export default Home;
