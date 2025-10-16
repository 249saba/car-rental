import React, { useState } from "react";
import pickup from "../../../assets/002-pickup.png";
import sedan from "../../../assets/011-sedan.png";
import suv from "../../../assets/012-suv.png";
import cabriolet from "../../../assets/039-cabriolet.png";
import minivan from "../../../assets/034-minivan.png";
import gear from "../../../assets/gear-shift.png";
import g17 from "../../../assets/g17.png";
import air_conditioned from "../../../assets/air_conditioned.png";

import brand_Logo from "../../../assets/brand_logo.png";
import Logo_1 from "../../../assets/Logo (1).png";
import Logo_2 from "../../../assets/Logo (2).png";
import Logo_3 from "../../../assets/Logo (3).png";
import Logo_4 from "../../../assets/Logo (4).png";
import Logo_5 from "../../../assets/Logo (5).png";
import nigeria_curr from "../../../assets/nigeria_curr.png";
import v_1 from "../../../assets/v2.png";
import v_2 from "../../../assets/v3.png";
import v_3 from "../../../assets/v4.png";
import v_4 from "../../../assets/v5.png";
import v_5 from "../../../assets/v6.png";
import v_6 from "../../../assets/v7.png";
import v_7 from "../../../assets/v8.png";
import v_8 from "../../../assets/v9.png";
import v_9 from "../../../assets/vehicle_1.png";
import { useNavigate } from "react-router-dom";
// Dummy vehicle data
const carData = [
  {
    name: "Mercedes",
    price: "$25",
    image: v_1,
    features: ["Automatic", "PB 95", "Air Conditioner"],
  },
  {
    name: "Toyota",
    price: "$25",
    image: v_2,
    features: ["Manual", "PB 95", "Air Conditioner"],
  },
  {
    name: "Ferrari",
    price: "$25",
    image: v_3,
    features: ["Automatic", "PB 95", "Air Conditioner"],
  },
  {
    name: "Porsche",
    price: "$25",
    image: v_4,
    features: ["Manual", "PB 95", "Air Conditioner"],
  },
  {
    name: "Audi",
    price: "$25",
    image: v_5,
    features: ["Automatic", "PB 95", "Air Conditioner"],
  },
  {
    name: "Hyundai",
    price: "$25",
    image: v_6,
    features: ["Automatic", "PB 95", "Air Conditioner"],
  },
  {
    name: "Porsche",
    price: "$25",
    image: v_7,
    features: ["Manual", "PB 95", "Air Conditioner"],
  },
  {
    name: "Audi",
    price: "$25",
    image: v_8,
    features: ["Automatic", "PB 95", "Air Conditioner"],
  },
  {
    name: "Hyundai",
    price: "$25",
    image: v_9,
    features: ["Automatic", "PB 95", "Air Conditioner"],
  },
];
const brands = [brand_Logo, Logo_1, Logo_2, Logo_3, Logo_4, Logo_5];
const FeatureIcon = ({ label }) => {
  if (label === "PB 95")
    return (
      <img
        src={g17}
        className="sm:w-[20px] sm:h-[20px] lg:w-[24px] lg:h-[24px]"
      />
    );
  if (label === "Automatic" || label === "Manual")
    return (
      <img
        src={gear}
        className="sm:w-[20px] sm:h-[20px] lg:w-[24px] lg:h-[24px]"
      />
    );
  if (label === "Air Conditioner")
    return (
      <img
        src={air_conditioned}
        className="sm:w-[20px] sm:h-[20px] lg:w-[24px] lg:h-[24px]"
      />
    );
  return null;
};
const vehicle_data = [
  { title: "All Vehicles" },
  { title: "Sedan", img: sedan },
  { title: "Cabriolet", img: cabriolet },
  { title: "Pickup", img: pickup },
  { title: "SUV", img: suv },
  { title: "Minivan", img: minivan },
];
const VehicleSelector = () => {
  const [selected, setSelected] = useState("All Vehicles");
  const navigate = useNavigate();
  return (
    <div className="py-12  bg-white ">
      <h2 className="sm:text-left lg:text-center px-4 lg:px-20 sm:text-[16px] lg:text-4xl font-bold mb-6 sm:mt-10 lg:mt-20">
        Select a vehicle group
      </h2>

      {/* Filter Buttons */}
      <div className="flex sm:overflow-scroll  lg:px-20 lg:overflow-hidden lg:items-center lg:justify-center sm:gap-6 lg:gap-3 my-10 sm:px-2 ">
        {vehicle_data.map((item, index) => (
          <div
            key={index}
            className={`min-w-[140px] max-w-[140px] shrink-0 px-10 h-[48px] rounded-full text-sm cursor-pointer
      flex items-center justify-center gap-2
      ${
        selected === item.title
          ? "bg-black text-white "
          : " bg-[#EEEEEE] text-black"
      }`}
            onClick={() => setSelected(item.title)}
          >
            {item.img && (
              <img
                src={item.img}
                className="w-5 h-5 object-contain"
                alt={item.title}
              />
            )}
            <span className="whitespace-nowrap">{item.title}</span>
          </div>
        ))}
      </div>

      <div className="grid px-4 lg:px-20 sm:grid-cols-1 lg:grid-cols-3 gap-10">
        {carData.map((car, idx) => (
          <div
            key={idx}
            className="bg-white relative rounded-xl border border-gray-200 sm:p-1 lg:p-4 flex flex-col justify-between sm:min-w-[350px] sm:max-w-[350px]  lg:w-[370px]  "
          >
            <div className="w-full flex items-center  justify-center">
              {" "}
              <img
                src={car.image}
                alt={car.name}
                className="w-full max-w-[300px] h-[200px] object-contain"
              />
            </div>

            <div className="flex justify-between sm:mt-2 lg:mt-4 ">
              <div>
                <h3 className="font-semibold text-[24px]">{car.name}</h3>
                <p className="text-base text-[#00000099]">Sedan</p>
              </div>
              <div className="text-right">
                <p className="font-semibold flex items-center text-[24px]">
                  {car.price}
                </p>
                <p className="text-sm text-gray-400">per day</p>
              </div>
            </div>

            <div className="flex flex-row   sm:py-3   sm:justify-start lg:py-2   w-full  gap-5 text-xs text-[#00000099] sm:mt-0 lg:mt-4">
              {car.features.map((feature, i) => (
                <div
                  key={i}
                  className="flex sm:gap-2  lg:gap-1 items-center whitespace-nowrap"
                >
                  <FeatureIcon label={feature} />
                  <span className=" font-normal text-sm">{feature}</span>
                </div>
              ))}
            </div>
            <div className="w-full flex items-center justify-center">
              <button
                className="bg-[#303030] text-white text-sm  sm:mt-2 lg:mt-4  sm:w-[100%] py-2 lg:w-full rounded-md font-medium"
                onClick={() => {
                  navigate("/carDetail");
                }}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Brand Logos */}
      <div className="flex sm:overflow-scroll lg:overflow-hidden lg:justify-center  mt-16 lg:items-center sm:gap-10 lg:gap-28">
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

export default VehicleSelector;
