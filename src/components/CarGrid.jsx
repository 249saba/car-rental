import React, { useState } from "react";
import { FaCogs, FaSnowflake } from "react-icons/fa";
import { GiGasPump } from "react-icons/gi";
import arrow_right from "../assets/arrow-right (1).png";
import gear from "../assets/gear-shift.png";
import g17 from "../assets/g17.png";
import air_conditioned from "../assets/air_conditioned.png";
import v_1 from "../assets/v2.png";
import v_2 from "../assets/v3.png";
import v_3 from "../assets/v4.png";
import v_4 from "../assets/v5.png";
import v_5 from "../assets/v6.png";
import v_6 from "../assets/v7.png";
import v_7 from "../assets/v8.png";
import v_8 from "../assets/v9.png";
import v_9 from "../assets/vehicle_1.png";
import VehicleSelector from "../pages/Rental/Home/VehicleSelector";
import { useNavigate } from "react-router-dom";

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

const CarGrid = ({ heading }) => {
  const [isViewAll, setIsViewAll] = useState(false);
  const navigate = useNavigate();
  return (
    <section id="viewcar">
      <div className="content-container overflow-hidden">
        <div className="sm:px-4 lg:px-10 lg:py-12 font-poppins overflow-hidden">
          <div className="flex justify-between items-center mb-6 ">
            <h2 className="sm:text-xl lg:text-4xl font-bold w-2/3">
              {heading}
            </h2>
            <button
              className="sm:text-[14px] lg:text-lg font-bold flex items-center whitespace-nowrap justify-center gap-1 hover:underline"
              onClick={() => {
                navigate("/viewAll");
              }}
            >
              View All <img src={arrow_right} className="sm:hidden lg:block" />
            </button>
          </div>

          <div className="flex flex-row lg:flex-wrap  gap-10 items-center justify-between  sm:overflow-scroll lg:overflow-hidden ">
            {carData.map((car, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-200 rounded-xl sm:p-1  lg:p-4 flex flex-col justify-between sm:min-w-[350px] sm:max-w-[350px]  lg:w-[370px] "
              >
                <div className="w-full flex items-center  justify-center">
                  {" "}
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full max-w-[300px] h-[200px] object-contain"
                  />
                </div>

                <div className="flex justify-between  sm:mt-2 lg:mt-4 ">
                  <div>
                    <h3 className="font-semibold text-[24px]">{car.name}</h3>
                    <p className="sm:text-[16px] lg:text-base text-gray-500">
                      Sedan
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-[24px]">{car.price}</p>
                    <p className="text-sm text-gray-400">per day</p>
                  </div>
                </div>

                <div className="flex flex-row   sm:py-3   sm:justify-start lg:py-2  sm:gap-3 w-full lg:gap-5 text-xs text-[#00000099] sm:mt-0 lg:mt-4">
                  {car.features.map((feature, i) => (
                    <div
                      key={i}
                      className="flex  sm:gap-2 lg:gap-1 items-center   whitespace-nowrap "
                    >
                      <FeatureIcon label={feature} />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="w-full flex items-center justify-center pb-3">
                  <button
                    className="bg-[#303030] text-white text-sm lg:mt-4 py-2 sm:w-[100%] lg:w-full rounded-md font-medium"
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
        </div>
      </div>
    </section>
  );
};

export default CarGrid;
