import React, { useState } from "react";
import gear from "../assets/gear-shift.png";
import g17 from "../assets/g17.png";
import air_conditioned from "../assets/air_conditioned.png";
import v_1 from "../assets/customer_audi_rs7sportback.png";
import v_2 from "../assets/customer_1.png";
import v_3 from "../assets/customer_2.png";
import v_4 from "../assets/v5.png";
import arrow_right from "../assets/arrow-right (1).png";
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
    name: "Ferrari",
    price: "$25",
    image: v_4,
    features: ["Automatic", "PB 95", "Air Conditioner"],
  },

];

const FeatureIcon = ({ label }) => {
  if (label === "PB 95")
    return <img src={g17} className="sm:w-[20px] sm:h-[20px] lg:w-[24px] lg:h-[24px]" />;
  if (label === "Automatic" || label === "Manual")
    return <img src={gear} className="sm:w-[20px] sm:h-[20px] lg:w-[24px] lg:h-[24px]" />;
  if (label === "Air Conditioner")
    return <img src={air_conditioned} className="sm:w-[20px] sm:h-[20px] lg:w-[24px] lg:h-[24px]" />;
  return null;
};

const CustomerCarGrid = ({heading}) => {
  const [isViewAll, setIsViewAll] = useState(false);
  const navigate = useNavigate();
  return (
    <section id="viewcar">
     <div className="content-container overflow-hidden py-10" >
      <div className=" py-12 font-poppins overflow-hidden">
        <div className="sm:px-8 lg:px-10 flex justify-between items-center mb-6 ">
          <h2 className="sm:text-xl lg:text-4xl font-bold">
            {heading}
          </h2>
          <button
            className="sm:text-[14px] lg:text-lg font-bold flex items-center whitespace-nowrap justify-center gap-1 hover:underline"
            onClick={() => {
              navigate("/ViewAllCars");
            }}
          >
            View All <img src={arrow_right} className="sm:hidden lg:block"/>
          </button>
        </div>

        <div className="flex sm:px-8 lg:px-10 flex-row  gap-2 sm:overflow-scroll lg:overflow-hidden  relative lg:right-0">
          {carData.map((car, idx) => (
            <div
              key={idx}
              className="bg-white    rounded-xl  border border-gray-200 sm:px-1 sm:py-4 lg:p-4 flex flex-col justify-between  "
            >
              <div className="w-full flex items-center  justify-center">
                {" "}
                <img
                  src={car.image}
                  alt={car.name}
                 className="w-full max-w-[300px] h-[200px] object-contain"
                />
              </div>

              <div className="flex justify-between sm:p-2 sm:mt-2 lg:mt-4 ">
                <div>
                  <h3 className="font-semibold text-[24px]">
                    {car.name}
                  </h3>
                  <p className="sm:text-[16px] lg:text-base text-gray-500">
                    Sedan
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-[24px]">{car.price}</p>
                  <p className="text-sm text-gray-400">
                    per day
                  </p>
                </div>
              </div>

              <div className="flex items-center w-[350px]  sm:justify-start p-2 lg:justify-center gap-5 text-xs text-[#00000099] sm:mt-0 lg:mt-4">
                {car.features.map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-center sm:gap-2 lg:gap-1  justify-center whitespace-nowrap "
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
                  navigate("/CustomerCarDetail");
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

export default CustomerCarGrid;
