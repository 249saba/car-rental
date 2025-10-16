import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import cameraIcon from "../assets/Camera icon.png";
import profile_img from "../assets/profile_img.png";

export default function UserProfileForm() {
  const navigate = useNavigate();
  const user_Role = localStorage.getItem("role");
  const fileInputRef = useRef(null);
  const [profileImage, setProfileImage] = useState();
  const [successMessage, setSuccessMessage] = useState("");
  const isDefaultImage = !profileImage;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  const handleSaveChanges = (e) => {
    e.preventDefault();

    window.scrollTo({ top: 0, left: 0 });
    setSuccessMessage("Your profile has been successfully updated.");

    setTimeout(() => {
      setSuccessMessage("");
    }, 10000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6 mt-20">
      <div className="sm:w-full lg:w-2/3 bg-white sm:p-3 lg:p-10 rounded-2xl shadow-md">
        <div className="flex flex-col items-center mb-6 gap-3">
          <h2 className="mt-4 text-lg font-semibold text-[#2D2C3C]">
            Profile Photo
          </h2>
          <div className="relative w-48 h-48 flex items-center justify-center bg-[#D9D9D9] rounded-full">
            <img
              src={profileImage || profile_img}
              alt="Profile"
              className={`${
                isDefaultImage ? "w-1/2 h-1/2" : "w-full h-full rounded-full object-cover"
              }`}
            />
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />
            <div
              className="absolute bottom-4 right-1 bg-transparent p-1 cursor-pointer"
              onClick={() => fileInputRef.current.click()}
            >
              <img src={cameraIcon} alt="Upload" className="w-8 h-8" />
            </div>
          </div>
        </div>

        {successMessage && (
          <div className="mb-4 text-center text-green-600 font-semibold">
            {successMessage}
          </div>
        )}

        <form className="space-y-6">
          <div>
            <h3 className="text-md font-semibold text-[#000000] mb-2  lg:px-10">
              Profile Information
            </h3>
            <div className="space-y-4">
              <div className="flex sm:flex-col lg:flex-row items-center justify-center lg:px-6 gap-2">
                <label className="sm:w-full lg:w-[20%] font-semibold flex sm:items-start sm:justify-start lg:items-end lg:justify-end text-sm text-[#2D2C3C]">
                  Name:
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="sm:w-full lg:w-[80%] mt-1 px-4 py-2 border border-[#828282B2] rounded-md font-urbanist focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder:text-[#ACACAC]"
                />
              </div>
              <div className="flex sm:flex-col lg:flex-row items-center justify-center lg:px-6 gap-2">
                <label className="sm:w-full lg:w-[20%] font-semibold flex sm:items-start sm:justify-start lg:items-end lg:justify-end text-sm text-[#2D2C3C]">
                  Email:
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="sm:w-full lg:w-[80%] mt-1 px-4 py-2 border border-[#828282B2] rounded-md font-urbanist focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder:text-[#ACACAC]"
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-md font-semibold text-[#000000] mb-2 lg:px-10">
              Change Password
            </h3>
            <div className="space-y-4">
              <div className="flex sm:flex-col lg:flex-row items-center justify-center lg:px-6 gap-2">
                <label className="sm:w-full lg:w-[20%] font-semibold flex sm:items-start sm:justify-start lg:items-end lg:justify-end text-sm text-[#2D2C3C]">
                  Current Password:
                </label>
                <input
                  type="password"
                  placeholder="Enter Current Password"
                  className="sm:w-full lg:w-[80%] mt-1 px-4 py-2 border border-[#828282B2] rounded-md font-urbanist focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder:text-[#ACACAC]"
                />
              </div>
              <div className="flex sm:flex-col lg:flex-row items-center justify-center lg:px-6 gap-2">
                <label className="sm:w-full lg:w-[20%] font-semibold flex sm:items-start sm:justify-start lg:items-end lg:justify-end text-sm text-[#2D2C3C]">
                  New Password:
                </label>
                <input
                  type="password"
                  placeholder="Enter New Password"
                  className="sm:w-full lg:w-[80%] mt-1 px-4 py-2 border border-[#828282B2] rounded-md font-urbanist focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder:text-[#ACACAC]"
                />
              </div>
              <div className="flex sm:flex-col lg:flex-row items-center justify-center lg:px-6 gap-2">
                <label className="sm:w-full lg:w-[20%] font-semibold flex sm:items-start sm:justify-start lg:items-end lg:justify-end text-sm text-[#2D2C3C]">
                  Confirm Password:
                </label>
                <input
                  type="password"
                  placeholder="Enter Confirm Password"
                  className="sm:w-full lg:w-[80%] mt-1 px-4 py-2 border border-[#828282B2] rounded-md font-urbanist focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder:text-[#ACACAC]"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 w-full flex items-center justify-center">
            <button
              type="submit"
              className="sm:w-full lg:w-[70%] bg-[#303030] font-bold text-white py-2 rounded-[12px]"
              onClick={handleSaveChanges}
            >
              Save Changes
            </button>
          </div>
        </form>

        <div className="sm:mt-7 lg:mt-10 w-full flex items-center justify-center font-poppins">
          <button
            type="submit"
            className="sm:w-full lg:w-[70%] text-[#000000] font-bold border border-[#303030] py-2 rounded-[12px]"
            onClick={(e) => {
              e.preventDefault();
              localStorage.removeItem("role");
              navigate("/signin");
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
