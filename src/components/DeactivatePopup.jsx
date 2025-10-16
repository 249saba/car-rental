import React, { useRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import solar_calendar from "../assets/solar_calendar-bold.png";

export default function DeactivatePopup({ isOpen, onClose, onSave }) {
  const [deactivationDate, setDeactivationDate] = useState(null);
  const dateRef = useRef(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 font-poppins" onClick={onClose}>
      <div className="bg-[#F3FAFF] p-6 rounded-[16px] w-[90%] max-w-md shadow-lg"        onClick={(e) => e.stopPropagation()}>
        <h2 className="text-xl font-semibold text-black mb-2">Deactivate Car</h2>
        <p className="text-sm text-black mb-4">
          Kindly enter the time for deactivation of the car.
        </p>

        <div
          className="flex items-center justify-between border border-[#F0F0F0] rounded-[12px] h-[50px] px-3 bg-[#FFFFFF] text-sm relative mb-4"
        //   style={{ backgroundColor: "rgba(25, 26, 21, 0.1)" }}
        >
          {/* <label className="text-black mr-2 whitespace-nowrap opacity-[33%]">
            Select date
          </label> */}
        
            <DatePicker
              selected={deactivationDate}
              onChange={(date) => setDeactivationDate(date)}
              placeholderText="    Select date"
              dateFormat="dd/MM/yyyy"
              className="outline-none text-sm w-full bg-transparent"
              ref={dateRef}
            />
            <img
              className="cursor-pointer w-5 h-5"
              src={solar_calendar}
              onClick={() => dateRef.current?.setFocus()}
            />
         
        </div>

        <button
          className="w-full bg-[#303030] text-white py-2 font-medium rounded-[8px]"
          onClick={() => {
            if (deactivationDate) {
              onSave(deactivationDate);
            } else {
              alert("Please select a date first.");
            }
          }}
        >
          Save
        </button>
      </div>
    </div>
  );
}
