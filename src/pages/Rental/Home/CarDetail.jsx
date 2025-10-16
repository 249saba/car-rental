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
const CarDetail = () => {
  const [isViewAll, setisViewAll] = useState();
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
            <Specifications title="carDetail" />
          </div>

          {/* Map and Equipments */}
          <div className="grid lg:grid-cols-2 py-10 sm:px-5 lg:px-16 gap-8">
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

            <div className="lg:mt-6 sm:flex flex-col gap-10   lg:hidden ">
              <div className="flex items-center gap-3">
                <img
                  src={Ellipse_11}
                  alt="jenny"
                  className="w-10 h-10 rounded-full"
                />
                <span className="font-medium text-[#252525]">Jenny Wilson</span>
              </div>

              <button
                className="bg-[#303030] text-white px-4 sm:py-3  lg:py-2 font-semibold w-full rounded-[12px]"
                onClick={() => {
                  navigate("/bookNow");
                }}
              >
                Rent a car
              </button>
            </div>
          </div>

          {/* Reviews */}
          <div className="lg:mt-5">
            <div className="flex items-center justify-between mb-6 sm:px-5 lg:pl-20 font-poppins">
              <h3 className="sm:text-xl lg:text-4xl font-bold">Reviews</h3>
              <button
                className="text-lg text-black sm:font-medium lg:font-bold flex items-center gap-1"
                onClick={() => {
                  navigate("/Review");
                }}
              >
                View All <img src={arrowright} className="w-4 h-4 sm:hidden lg:block" />
              </button>
            </div>

            <div className="relative overflow-hidden  sm:px-5 lg:pl-20">
              <div className="flex sm:gap-5 lg:gap-20 pl-0 relative  ">
                {review_data?.map((review, index) => (
                  <div
                    key={index}
                    className="sm:w-2/3 lg:w-[calc(33.333%-1rem)] flex-shrink-0 lg:p-4 border rounded-lg bg-white"
                  >
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2">
                        <img
                          src={review.avatar}
                          className="w-10 h-10 rounded-full"
                          alt={review.name}
                        />
                        <div className="text-[#333333] font-bold sm:text-[10px] lg:text-sm">
                          {review.name}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <img
                          src={review.carImg_1}
                          className="w-10 h-8 object-cover rounded-md"
                        />
                        <img
                          src={review?.carImg_2}
                          className="w-10 h-8 object-cover rounded-md"
                        />
                      </div>
                    </div>
                    <p className="sm:text-[10px] lg:text-sm text-[#333333]">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
    
    </>
  );
};

export default CarDetail;
