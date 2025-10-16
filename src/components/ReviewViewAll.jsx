import React, { useState } from "react";
import Ellipse_4 from "../assets/Ellipse 11.png";
import review_1 from "../assets/review_1.png";
import review_2 from "../assets/review_2.png";
import backarrow from "../assets/backarrow.png";
import { useNavigate } from "react-router-dom";
function ReviewViewAll() {
  const navigate=useNavigate()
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
    {
      name: "Bravo",
      text: "The pickup and drop-off were incredibly convenient. The location was easy to find, and the process was quick and efficient.",
      avatar: Ellipse_4,
      carImg_1: review_1,
      carImg_2: review_2,
    },
    {
      name: "Alvina",
      text: "I was impressed with the wide selection of vehicles available. I was able to find the perfect car for my needs, and it was in excellent condition.",
      avatar: Ellipse_4,
      carImg_1: review_1,
      carImg_2: review_2,
    },
    {
      name: "Charles",
      text: "online booking was a breeze! Everything was clearly laid out, and I had no issues picking up the car. The whole process was fast and efficient.",
      avatar: Ellipse_4,
      carImg_1: review_1,
      carImg_2: review_2,
    },
  ];
  return (
    <div className="sm:mt-20 lg:mt-40 relative flex flex-col sm:px-10 lg:px-28 gap-5 ">
    
      <button
        className="sm:hidden lg:flex items-center justify-center text-2xl p-2 rounded-full   w-8 h-8"
        style={{
          backgroundColor: "rgba(48, 48, 48, 0.10)",
          color: "#000000",
        }}
        onClick={() => {
          navigate("/carDetail");
        }}
      >
        <img src={backarrow} />
      </button>

      <div className="">
        <h3 className="flex sm:items-center pl-20 lg:items-start lg:justify-start sm:justify-center text-4xl font-bold mb-6 sm:hidden lg:block">Reviews</h3>

        <div className="relative overflow-hidden">
      
          <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6 lg:px-20">
            {review_data?.map((review, index) => (
              <div
                key={index}
                className="w-full flex-shrink-0 sm:p-2 lg:p-4 border rounded-lg bg-white shadow-sm"
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <img
                      src={review.avatar}
                      className="w-10 h-10 rounded-full"
                      alt={review.name}
                    />
                    <div className="text-[#333333] font-bold">
                      {review.name}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <img
                      src={review.carImg_1}
                      className="w-10 h-8 object-cover rounded-md"
                      alt="Car 1"
                    />
                    <img
                      src={review?.carImg_2}
                      className="w-10 h-8 object-cover rounded-md"
                      alt="Car 2"
                    />
                  </div>
                </div>
                <p className="text-sm text-[#333333]">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReviewViewAll;
