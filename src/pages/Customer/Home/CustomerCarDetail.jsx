import React, { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import map from "../../../assets/map.png";
import Ellipse_4 from "../../../assets/Ellipse 4.png";
import review_1 from "../../../assets/review_1.png";
import review_2 from "../../../assets/review_2.png";
import arrowright from "../../../assets/arrow-right.png";
import ReviewViewAll from "../../../components/ReviewViewAll";
import Specifications from "../../../components/Specifications";
import Ellipse_11 from "../../../assets/Ellipse 11.png";
import { useNavigate } from "react-router-dom";
const CustomerCarDetail = () => {
  const navigate = useNavigate("");
  const review_data = [
    {
      name: "Dhruv",
      text: "Great value for the price! The car was in excellent condition, and the staff was very accommodating.",
      avatar: Ellipse_4,
      carImg_1: review_1,
      carImg_2: review_2,
    },
    {
      name: "Johnson",
      text: "The staff was incredibly professional and efficient. I was in and out quickly. A top-notch rental experience.",
      avatar: Ellipse_4,
      carImg_1: review_1,
      carImg_2: review_2,
    },
    {
      name: "James",
      text: "The car was exceptional. They take great care to ensure it’s comfortable and safe.",
      avatar: Ellipse_4,
      carImg_1: review_1,
      carImg_2: review_2,
    },
  ];
  return (
    <>

        <div className="py-6 px-2 bg-white font-poppins overflow-hidden">
          <div>
            {/* Specs */}
            <Specifications title="CustomerCarDetail" />
          </div>

          {/* Map and Equipments */}
          <div className="grid lg:grid-cols-2 py-10 lg:px-16 gap-8">
            <div className="border border-[#F0F0F0] rounded-[10px] p-5">
              <h4 className="font-semibold mb-2">Garage Location</h4>
              <div className=" overflow-hidden ">
                <img
                  src={map}
                  alt="map"
                  className="sm:w-full lg:w-full h-[220px] object-cover rounded-[20px] border border-[#DDDDDD]"
                />
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Car Equipment</h4>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                {[
                  "ABS",
              
         
                  "Air Bags",
                  "Cruise Control",
                  "Air Conditioner",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-[#00000099]"
                  >
                    <FaCheckCircle className="text-black" /> {item}
                  </div>
                ))}
              </div>
            </div>

           
          </div>

     
        </div>
   
    </>
  );
};

export default CustomerCarDetail;
