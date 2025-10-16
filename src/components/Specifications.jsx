import React ,{useState} from "react";
import { FaCheckCircle } from "react-icons/fa";
import shift from "../assets/gear-shift.png";
import g17 from "../assets/g17.png";
import dist from "../assets/free-icon-distance-9709725 1.png";
import g3353 from "../assets/g3353.png";
import Mask_group from "../assets/Mask group.png";
import Ellipse_11 from "../assets/Ellipse 11.png";
import car_2 from "../assets/car (2).png";
import car_5 from "../assets/image (5).png";
import car_6 from "../assets/image (6).png";
import car_7 from "../assets/image (7).png";
import DeactivatePopup from "../components/DeactivatePopup";
import { useNavigate } from "react-router-dom";

function Specifications({ title }) {
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();
const handleDeactivate = () => setShowPopup(true);

const handleSave = (date) => {

  alert(`Car will be deactivated on ${date.toLocaleDateString()}`);
  setShowPopup(false);
};

  return (
    <>
        <div className="grid sm:px-3 sm:grid-cols-1  lg:px-16 lg:grid-cols-2 gap-8 sm:mt-20 lg:mt-40">
      {" "}
      <div>
        <h2 className="text-2xl font-bold mb-2">Mercedes</h2>
        <p className="text-xl font-semibold text-black mb-4">
          $25 <span className="text-gray-500 text-sm">/ day</span>
        </p>
        <img
          src={car_2}
          alt="car"
          className="sm:w-[100%] lg:w-[90%]  h-[250px]"
        />
        <div className="flex items-center justify-start sm:gap-1 lg:gap-5 mt-4">
          <img
            src={car_5}
            className="w-24 h-24 rounded-md "
            alt="thumb"
          />
          <img
            src={car_6}
            className="w-24 h-24 rounded-md "
            alt="thumb"
          />
          <img
            src={car_7}
            className="w-24 h-24 rounded-md "
            alt="thumb"
          />
        </div>
      </div>
      <div className=" rounded-lg  font-poppins">
        <h3 className="text-lg font-semibold  ">Technical Specifications</h3>
        <div className="grid grid-cols-3 mt-10  sm:gap-2 lg:gap-10 text-sm text-black">
          <div className="flex flex-col items-start gap-2 rounded-[12px] bg-[#FAFAFA] p-2">
            <img src={shift} className="h-4 w-4" />{" "}
            <p className="font-semibold">Gear Box</p>{" "}
            <p className="text-[#00000099]">Automatic</p>
          </div>

          <div className="flex flex-col items-start gap-2  rounded-[12px] bg-[#FAFAFA] p-2">
            <img src={g17} className="h-4 w-4" /> <span className="font-semibold">Fuel</span>{" "}
            <span className="text-[#00000099]">Petrol</span>
          </div>
          <div className="flex flex-col items-start gap-2  rounded-[12px] bg-[#FAFAFA] p-2">
            <img src={g3353} className="h-4 w-4" /> <span className="font-semibold">Doors</span>{" "}
            <span className="text-[#00000099]">2</span>
          </div>
          <div className="flex flex-col items-start gap-2  rounded-[12px] bg-[#FAFAFA] p-2">
            <img src={shift} className="h-4 w-4" /> <span className="font-semibold text-left text-[12px]">Air Conditioner</span>{" "}
            <span className="text-[#00000099]">Yes</span>
          </div>
          <div className="flex flex-col items-start gap-2  rounded-[12px] bg-[#FAFAFA] p-2">
            <img src={Mask_group} className="h-4 w-4" />
            <span className="font-semibold">Seats</span> <span className="text-[#00000099]">5</span>
          </div>
          <div className="flex flex-col items-start gap-2  rounded-[12px] bg-[#FAFAFA] p-2">
            <img src={dist} className="h-4 w-4" /> <span className="font-semibold">Distance</span>{" "}
            <span className="text-[#00000099]">500</span>
          </div>
        </div>
        {title == "carDetail" ? (
          <div className="mt-6  flex-row items-center justify-between  sm:hidden lg:flex ">
            <div className="flex flex-row items-center gap-3">
              <img
                src={Ellipse_11}
                alt="jenny"
                className="w-10 h-10 rounded-full"
              />
              <span className="font-medium text-[#252525]">Jenny Wilson</span>
            </div>

            <button
              className="bg-[#303030] text-white px-4 py-2 w-[200px] font-semibold rounded-[12px]"
              onClick={() => {
                navigate("/bookNow");
              }}
            >
              Rent a car
            </button>
          </div>
        ):title == "CustomerCarDetail" ?   <div className="mt-6  flex-row items-center justify-between gap-2   flex ">
      <button
          className="border border-[#303030] text-[#303030] px-1 py-2 sm:w-[170px] lg:w-[250px] font-semibold rounded-[12px]"
          onClick={handleDeactivate}

        >
          Deactivate Car
        </button>

        <button
          className="bg-[#303030] text-white px-4 py-2 sm:w-[150px] lg:w-[250px] font-semibold rounded-[12px]"
          onClick={() => {
            navigate("/CustomerCarDetail/Edit");
          }}
        >
         Edit Car
        </button>
      </div>: (
          <div className="sm:mt-5 lg:mt-14 font-poppins">
            <h4 className="text-lg font-semibold mb-2 font-poppins">Car Equipment</h4>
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
        )}
      </div>
    </div>
          <DeactivatePopup isOpen={showPopup} onClose={() => setShowPopup(false)} onSave={handleSave} />
    </>

  );
}

export default Specifications;
