import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import editform from "../assets/editform.png";
import drop_downArrow from "../assets/drop_downArrow.png";

export default function AddEdit() {
  const [vehicleType, setVehicleType] = useState(null);
  const [carSpecifications, setCarSpecifications] = useState({});
  const [carEquipments, setCarEquipments] = useState({});
  const [openDropdown, setOpenDropdown] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const dropdownRefs = useRef({});
  const { status } = useParams();
  const navigate = useNavigate();

  // useEffect(() => {
  //   function handleClickOutside(event) {
  //     Object.values(dropdownRefs.current).forEach((ref) => {
  //       if (ref && !ref.contains(event.target)) {
  //         setOpenDropdown(null);
  //       }
  //     });
  //   }
  //   document.addEventListener("mousedown", handleClickOutside);
  //   return () => document.removeEventListener("mousedown", handleClickOutside);
  // }, []);

  const Specifications = [
    {
      id: "Gear_Box",
      Label: "Gear Box",
      placeholder: "Select",
      popupHeading: "Select Gear Box",
      options: [
        { label: "Yes", value: "Yes" },
        { label: "No", value: "No" },
      ],
    },
    {
      id: "Fuel_Type",
      Label: "Fuel Type",
      placeholder: "Select",
      popupHeading: "Select Fuel Type",
      options: [
        { label: "Turbo", value: "Turbo" },
        { label: "Petrol", value: "Petrol" },
        { label: "Hybrid", value: "Hybrid" },
      ],
    },
    {
      id: "Seats",
      Label: "No. of Seats",
      placeholder: "Select",
      popupHeading: "No. of Seats",
      options: [
        { label: "1", value: "1" },
        { label: "2", value: "2" },
        { label: "3", value: "3" },
        { label: "4", value: "4" },
      ],
    },
    {
      id: "Air_Conditioner",
      Label: "Air Conditioner",
      placeholder: "Select",
      popupHeading: "Air Conditioner",
      options: [
        { label: "Yes", value: "Yes" },
        { label: "No", value: "No" },
      ],
    },
  ];

  const Car_Equipments = [
    {
      id: "Breaks",
      Label: "Breaks",
      placeholder: "Select",
      popupHeading: "Break Type",
      options: [
        { label: "Drum Break", value: "Drum Break" },
        { label: "ABS", value: "ABS" },
        { label: "Disc Break", value: "Disc Break" },
      ],
    },
    {
      id: "Air_Bags",
      Label: "Air Bags",
      placeholder: "Select",
      popupHeading: "Air Bags",
      options: [
        { label: "1", value: "1" },
        { label: "2", value: "2" },
        { label: "3", value: "3" },
        { label: "4", value: "4" },
      ],
    },
    {
      id: "Cruise_Control",
      Label: "Cruise Control",
      placeholder: "Select",
      popupHeading: "Cruise Control",
      options: [
        { label: "Yes", value: "Yes" },
        { label: "No", value: "No" },
      ],
    },
  ];

  const vehicle = [
    {
      id: "vehicle",
      placeholder: "Vehicle Type",
      popupHeading: "Select Vehicle Type",
      options: [
        { label: "Sedan", value: "Sedan" },
        { label: "SUV", value: "SUV" },
        { label: "Hatchback", value: "Hatchback" },
        { label: "Cabrio", value: "Cabrio" },
      ],
    },
  ];
   const handleSaveChanges = (e) => {
    e.preventDefault();

    window.scrollTo({ top: 0, left: 0 });
    setSuccessMessage(status=="Add"?"Data has been successfully Save.":"Data has been successfully updated");

 
      setTimeout(() => {
    
      navigate(-1)
    }, 3000);
  };
  const handleDropdownSelect = (category, id, option) => {
    
    if (category === "vehicle") {
      setVehicleType(option.value);  
    } else if (category === "spec") {
      setCarSpecifications((prev) => ({ ...prev, [id]: option.value }));
    } else if (category === "equip") {
      setCarEquipments((prev) => ({ ...prev, [id]: option.value }));
    }
    setOpenDropdown(null);  
  };

  const renderCustomDropdown = (item, selectedOption, onClickHandler, category) => {
    console.log("selectedOption",selectedOption)
  return  (
      <div ref={(el) => (dropdownRefs.current[item.id] = el)} className="relative w-full space-y-2">
      <label className="font-semibold text-lg text-[#000000] font-urbanist">{item.Label}</label>
      
      <div
        className="border border-[#D9D9D9] rounded-[10px] cursor-pointer p-3 flex justify-between items-center"
        onClick={() => {console.log("category",item.id,openDropdown);setOpenDropdown(item.id)}}
      >
        <span className={`${selectedOption ? "text-black" : "text-[#cbcaca]"}`}>
          {selectedOption || item.placeholder}
        </span>
        <img
          src={drop_downArrow}
          className={` absolute right-3 text-[#000000] opacity-40 ${
            item.placeholder === "Vehicle Type" ? "top-[25%]" : "top-[55%]"
          }`}
          alt="dropdown"
        />
      </div>
      {openDropdown == item.id && (
        <div className="absolute top-full left-0 mt-2 w-full z-50 rounded-[10px] bg-[#f4fafd] shadow-lg border border-[#A6A9ACB2]">
          <div className="px-3 pt-3 pb-2 font-semibold text-sm text-black border-b border-[#A6A9ACB2]">
            {item.popupHeading}
          </div>
          {item.options.map((option) => (
            <div
              key={option.value}
              className="p-4 text-sm hover:bg-[#e3f0f8] cursor-pointer border-b last:border-b-0"
              onClick={(e) => {
                e.stopPropagation(); 
                console.log("category","category")
                onClickHandler(category, item.id, option);
              }}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
     )};

  return (
    <div className="max-w-5xl mx-auto sm:p-6 lg:p-8 sm:mt-10 lg:mt-28">
      <h1 className="text-2xl font-semibold mb-2 font-poppins">{status} Car</h1>
      <p className="text-[#000000] mb-6 font-poppins font-semibold">Fill out the car information</p>
      {successMessage && (
          <div className="mb-4 text-center text-green-600 font-semibold">
            {successMessage}
          </div>
        )}
      <div className="space-y-6">
        {/* Image */}
        <div className="flex justify-center items-center rounded-[10px] h-40 cursor-pointer">
          <img src={editform} alt="form upload" />
        </div>

        {/* Text Inputs */}
        <div className="space-y-4">
          <input type="text" placeholder="Car Name" className="input-style" />
          <input type="text" placeholder="Car Model" className="input-style" />
          <input type="text" placeholder="Car Rent" className="input-style" />
          <input type="text" placeholder="Speed" className="input-style" />
          {vehicle.map((item) =>
          
            renderCustomDropdown(item, vehicleType, handleDropdownSelect, "vehicle") 
          
            
          )}
        </div>

        <h2 className="font-bold text-xl text-[#000000] font-urbanist">Specifications</h2>
        {Specifications.map((item) =>
          renderCustomDropdown(item, carSpecifications[item.id], handleDropdownSelect, "spec")
        )}

        <div className="space-y-2">
          <h2 className="font-semibold">Distance</h2>
          <input type="text" placeholder="Distance" className="input-style" />
        </div>

        <h2 className="font-bold text-xl text-[#000000] font-urbanist">Car Equipments</h2>
        {Car_Equipments.map((item) =>
          renderCustomDropdown(item, carEquipments[item.id], handleDropdownSelect, "equip")
        )}

        <div className="space-y-2">
          <h2 className="font-semibold text-lg text-[#000000] font-urbanist">Location</h2>
          <input type="text" placeholder="Add Location" className="input-style" />
        </div>

        <div className="pt-4 lg:px-20 flex items-center justify-center">
          <button
            className="sm:w-[100%] lg:w-[80%] font-bold bg-[#303030] text-white py-3 rounded-[12px] hover:bg-gray-800 transition"
            // onClick={() => }
             onClick={handleSaveChanges}
          >
            Save Car
          </button>
        </div>
      </div>

      <style>{`
        .input-style {
          width: 100%;
          color: #000000;
          // opacity: 0.54;
          border: 1px solid #A6A9ACB2;
          border-radius: 10px;
          padding: 12px;
        }
      input::placeholder {
  opacity: 0.54;
}
`}
            </style>
    </div>
  );
}
