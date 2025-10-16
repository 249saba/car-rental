import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import reviewIllustration from "../../../assets/review-illustration.png";
import carImage from "../../../assets/yellow-audi.png";
import carThumb1 from "../../../assets/thumb1.png";
import carThumb2 from "../../../assets/thumb2.png";
import carThumb3 from "../../../assets/thumb3.png";

const BookingDetails = () => {
  const { status } = useParams();
  const [addReview, setAddReview] = useState(false);
  const [isCancel, setisCancel] = useState(false);
  const navigate = useNavigate();
  const user_role = localStorage.getItem("role");
    const [selectedImage, setSelectedImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
    }
  };
  return (
    <div className="py-6 px-10 max-w-7xl mx-auto bg-white sm:mt-10 lg:mt-28">
      <h2 className="text-xl sm:text-2xl font-bold mb-6 sm:hidden lg:block">
        Booking Details
      </h2>

      <div className="flex flex-col lg:flex-row gap-10 py-10">
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-2">Audi</h3>
          <p className="text-lg font-bold mb-4">
            $25 <span className="text-sm font-normal">/ day</span>
          </p>
          <img
            src={carImage}
            alt="Audi"
            className="w-full max-w-md object-contain mb-6"
          />

          <div className="flex gap-4 items-center justify-start">
            <img
              src={carThumb1}
              alt="Thumb 1"
              className="w-20 h-14 rounded-md object-cover border"
            />
            <img
              src={carThumb2}
              alt="Thumb 2"
              className="w-20 h-14 rounded-md object-cover border"
            />
            <img
              src={carThumb3}
              alt="Thumb 3"
              className="w-20 h-14 rounded-md object-cover border"
            />
          </div>
        </div>

        <div className="flex-1 bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-4">
          <div className="flex justify-between">
            <span className="text-gray-500">Car</span>
            <span className="font-medium">Audi</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Total days</span>
            <span className="font-medium">4</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Price per day</span>
            <span className="font-medium">$100</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Status</span>
            <span
              className={`font-extrabold ${
                status == "Active"
                  ? "text-[#2CDC00]"
                  : status == "Completed"
                  ? "text-[#1583B6]"
                  : "text-[#FF1100]"
              } `}
            >
              {status}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Hosted By</span>
            <span className="font-medium">Jenny Wilson</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Pick up date</span>
            <span className="font-medium flex whitespace-nowrap">Dec 24, 2025</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Drop off date</span>
            <span className="font-medium flex whitespace-nowrap">Dec 24, 2025</span>
          </div>
          <div className="flex justify-between border-t pt-4 font-bold">
            <span>Total</span>
            <span>$400</span>
          </div>
        </div>
      </div>

      {status == "Completed" && user_role!="host" && addReview == false ? (
        <div className="flex justify-center mt-10">
          <button
            className="bg-[#303030] cursor-pointer w-[400px] text-white text-sm font-semibold py-3 px-6 rounded-lg"
            onClick={() => {
              setAddReview(true);
            }}
          >
            Add Review
          </button>
        </div>
      ) : (
        ""
      )}
      {status == "Active" && user_role!="host" && isCancel == false ? (
        <div className="flex justify-center mt-10">
          <button
            className="bg-[#303030] cursor-pointer w-[400px] text-white text-sm font-semibold py-3 px-6 rounded-lg"
            onClick={() => {
              setisCancel(true);
            
            }}
          >
            Cancel Booking?
          </button>
        </div>
      ) : (
        ""
      )}
      {addReview ? (
        <div className="min-h-screen bg-white  pt-20 sm:px-4 lg:px-20 font-poppins">
          <h2 className="text-2xl font-semibold mb-4">Add Review</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Form Section */}
           <div>
      <form
        className="flex flex-col space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          alert("Review submitted ✅");
          setAddReview(false);
        }}
      >
        <div>
          <label className="block text-sm text-[#000000] mb-1">Name</label>
          <input
            type="text"
            placeholder="Write Name"
            className="w-full px-4 py-2 rounded-[10px] border border-[#A6A9ACB2] focus:outline-none placeholder:text-[#000000] placeholder:text-[16px] placeholder:opacity-[39%]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            placeholder="Enter Email"
            className="w-full px-4 py-2 rounded-[10px] border border-[#A6A9ACB2] focus:outline-none placeholder:text-[#000000] placeholder:text-[16px] placeholder:opacity-[39%]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Add Review</label>
          <textarea
            placeholder="Write Review"
            rows={6}
            className="w-full px-4 py-2 rounded-[10px] border border-[#A6A9ACB2] focus:outline-none placeholder:text-[#000000] placeholder:text-[16px] placeholder:opacity-[39%]"
          ></textarea>
        </div>

        <div>
          <label className="block text-sm mb-1">Add Photos</label>

          {/* Hidden file input */}
          <input
            type="file"
            accept="image/*"
            id="upload-photo"
            className="hidden"
            onChange={handleImageUpload}
          />

          {/* Clickable label */}
          <label
            htmlFor="upload-photo"
            className="w-full sm:w-[180px] h-[120px] border-2 border-dashed border-gray-300 flex items-center justify-center rounded-md cursor-pointer hover:border-gray-500"
          >
            {selectedImage ? (
              <img
                src={selectedImage}
                alt="Preview"
                className="h-full w-full object-cover rounded-md"
              />
            ) : (
              <span className="text-sm text-gray-600">+ Add Photos</span>
            )}
          </label>
        </div>

        <div className="w-full flex items-start justify-start">
          <button
            type="submit"
            className="bg-[#303030] text-white px-6 py-3 rounded-md sm:w-full lg:w-[400px] font-bold mt-4 hover:bg-gray-800"
          >
            Submit review
          </button>
        </div>
      </form>
    </div>

            {/* Illustration Section */}
            <div className="hidden lg:flex items-start justify-center">
              <img
                src={reviewIllustration}
                alt="Review Illustration"
                className="max-h-[400px] object-contain"
              />
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      {isCancel && (
        <div className="fixed inset-0 bg-black bg-opacity-40 font-poppins flex items-center justify-center z-50">
          <div className="bg-white rounded-xl px-2 py-4 w-[320px] text-center shadow-lg">
            <h2 className="text-lg font-semibold mb-2">Cancel Booking?</h2>
            <p className="text-sm text-[#333333]">
              You are attempting to cancel this booking.
            </p>
            <p className="text-sm text-[#333333] mb-6">Are you sure?</p>

            <div className="flex justify-between gap-4">
              <button
                onClick={() => setisCancel(false)}
                className="bg-transparent  text-black font-bold w-1/2 py-2 rounded-md"
              >
                No
              </button>
              <button
                onClick={() => {
                  setisCancel(false);
                navigate("/Booking/canceled")
                }}
                className="bg-[#262626] text-white font-bold w-1/2 py-2 rounded-md"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingDetails;
