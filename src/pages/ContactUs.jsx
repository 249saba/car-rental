import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify"; // Importing toast and ToastContainer
import "react-toastify/dist/ReactToastify.css"; // Importing the toast styles
import location from "../assets/locaation.png";
import phone from "../assets/phone.png";
import mail from "../assets/mail.png";
import brand_Logo from "../assets/brand_logo.png";
import Logo_1 from "../assets/Logo (1).png";
import Logo_2 from "../assets/Logo (2).png";
import Logo_3 from "../assets/Logo (3).png";
import Logo_4 from "../assets/Logo (4).png";
import Logo_5 from "../assets/Logo (5).png";

export default function ContactUs() {
  const brands = [
    brand_Logo, Logo_1, Logo_2, Logo_3, Logo_4, Logo_5
  ];

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page refresh on form submit
    toast.success("Message sent successfully!", { // Show toast on successful submission
top:0, // Position of the toast
      autoClose: 3000, // Duration for the toast (3 seconds)
      hideProgressBar: true, // Hide the progress bar
    });
  };

  return (
    <div className=" py-10  lg:mt-28  content-container ">
      <div className="text-center mb-10 sm:px-4 lg:px-16 sm:hidden lg:block">
        <h1 className="text-3xl font-bold ">Contact Us</h1>
        <p className="text-sm text-gray-500 mt-2">
          Home / <span className="text-black">Contact Us</span>
        </p>
      </div>

      <div className="rounded-xl lg:bg-[#EBEBEB] sm:p-6 lg:px-16 md:flex gap-8 sm:w-full lg:max-w-6xl lg:mx-auto">
        {/* Left Side - Contact Info */}
        <div className="lg:bg-[#EBEBEB] lg:p-6 rounded-xl sm:w-full lg:w-1/2 mb-6 lg:mb-0">
          <h2 className="text-3xl font-semibold mb-4">Get In Touch!</h2>
          <p className="text-sm text-[#333333] sm:mb-4 lg:mb-6 font-medium">
            Fill up the form and our Team will get back to you within 24 hours.
          </p>

          <div className="sm:space-y-4 lg:space-y-8">
            <div className="flex items-center bg-[#30303038] rounded-[12px] px-4 py-3 text-sm border border-solid border-[#4D4D4D]">
              <img className="w-5 h-5 mr-3 text-gray-700" src={location} />
              Piazza Napoleone, Lucca, Tuscany
            </div>

            <div className="flex items-center bg-[#30303038] rounded-[12px] px-4 py-3 text-sm border border-solid border-[#4D4D4D]">
              <img className="w-5 h-5 mr-3 text-gray-700" src={phone} />
              +39 346 368 5708
            </div>

            <div className="flex items-center bg-[#30303038] rounded-[12px] px-4 py-3 text-sm border border-solid border-[#4D4D4D]">
              <img className="w-5 h-5 mr-3 text-gray-700" src={mail} />
              italianlimo@gmail.com
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="md:w-1/2 bg-[#EBEBEB] lg:p-4 sm:rounded-[12px] lg:rounded-[24px]">
          <form className="space-y-4 lg:bg-[#FFFFFF4D] p-4 sm:rounded-[12px] lg:rounded-[24px]" onSubmit={handleSubmit}>
            <div>
              <label className="text-lg font-semibold block mb-1">
                Name and Surname
              </label>
              <input
                type="text"
                placeholder="Enter your name and surname"
                className="w-full bg-[#FFFFFF] h-[45px] rounded-md px-4 py-2 text-sm focus:outline-none placeholder:text-[#333333]/50"
              />
            </div>

            <div>
              <label className="text-lg font-semibold block mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full bg-[#FFFFFF] h-[45px] rounded-md px-4 py-2 text-sm focus:outline-none placeholder:text-[#333333]/50"
              />
            </div>

            <div>
              <label className="text-lg font-semibold block mb-1">
                Message
              </label>
              <textarea
                rows={6}
                placeholder="Enter your Message"
                className="w-full bg-[#FFFFFF] rounded-md px-4 py-2 text-sm focus:outline-none placeholder:text-[#333333]/50"
              ></textarea>
            </div>

            <div className="flex flex-row items-center justify-center">
              <button
                type="submit"
                className="bg-[#303030] text-white text-sm font-medium rounded-md px-6 py-3 w-2/3"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="lg:p-6  mt-8">
      <div className="flex sm:overflow-scroll lg:overflow-hidden lg:justify-center mt-16 lg:items-center sm:gap-10 lg:gap-28">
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

      {/* ToastContainer component that will hold the toasts */}
      <ToastContainer />
    </div>
  );
}
