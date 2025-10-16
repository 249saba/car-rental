import React, { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import targetrevenue from "../assets/target-revenue.png";
import v2 from "../assets/v2.png";
import v3 from "../assets/v3.png";
import v4 from "../assets/v4.png";
import v5 from "../assets/v5.png";
import v6 from "../assets/v6.png";
import gear_shift from "../assets/gear-shift.png";
import g17 from "../assets/g17.png";
import air_conditioned from "../assets/air_conditioned.png";
import Arrow_down from "../assets/Arrow_down.png";
import { Link } from "react-router-dom";
const earningsData = [
  { month: "Jan", earnings: 300000 },
  { month: "Feb", earnings: 150000 },
  { month: "Mar", earnings: 250000 },
  { month: "Apr", earnings: 100000 },
  { month: "May", earnings: 130000 },
  { month: "Jun", earnings: 160000 },
  { month: "Jul", earnings: 200000 },
  { month: "Aug", earnings: 230000 },
  { month: "Sep", earnings: 210000 },
  { month: "Oct", earnings: 220000 },
  { month: "Nov", earnings: 190000 },
  { month: "Dec", earnings: 240000 },
];
const bookingsData = [
  {
    brand: "Mercedes",
    type: "Sedan",
    transmission: "Automatic",
    status: "Active",
    image: v2,
  },
  {
    brand: "Toyota",
    type: "Sedan",
    transmission: "Automatic",
    status: "Active",
    image: v3,
  },
  {
    brand: "Ferrari",
    type: "Sedan",
    transmission: "Automatic",
    status: "Active",
    image: v4,
  },
  {
    brand: "Porsche",
    type: "Sedan",
    transmission: "Manual",
    status: "Active",
    image: v5,
  },

  {
    brand: "Audi",
    type: "Sedan",
    transmission: "Automatic",
    status: "Active",
    image: v6,
  },
  {
    brand: "Toyota",
    type: "Sedan",
    transmission: "Automatic",
    status: "Active",
    image: v2,
  },

  {
    brand: "BMW",
    type: "Sedan",
    transmission: "Automatic",
    status: "Active",
    image: v3,
  },
  {
    brand: "Hyundai",
    type: "Sedan",
    transmission: "Automatic",
    status: "Active",
    image: v4,
  },
];

const BookingCard = ({ brand, type, transmission, status, image }) => (
  <>
    <div className="flex flex-row justify-between lg:h-[170px] items-center  border border-[#A9A9A9] rounded-[15px] sm:px-2 sm:py-2 lg:p-4  my-10 font-worksans ">
      <div className="flex sm:w-[40%] lg:w-[80%] items-center justify-between sm:gap-1 lg:gap-10 ">
        <div className="sm:hidden lg:block  lg:w-[450px]">
          <img
            src={image}
            alt={brand}
            className="sm:w-[100px] sm:h-[100px] lg:w-[400px] lg:h-[180px] object-contain "
          />
        </div>
        <img
          src={image}
          alt={brand}
          className="sm:w-[100px] sm:block lg:hidden sm:h-[130px] lg:w-[400px] lg:h-[180px] object-contain "
        />

        <div className="flex flex-col items-start sm:gap-2 lg:gap-10 justify-between text-left  w-full">
          <div className="flex flex-col gap-1 text-left justify-between  ">
            <div className="flex flex-row  items-center sm:gap-1 lg:gap-3">
              {" "}
              <h3 className="sm:text-base lg:text-lg font-semibold sm:w-[80px] lg:w-[100px]">
                {brand}
              </h3>{" "}
              {status && (
                <div
                  className={`sm:text-[10px] lg:text-[10px] font-semibold flex items-center justify-center sm:px-[2px] lg:px-2 rounded-[4px] ${
                    status === "Completed"
                      ? "bg-[#58CAFE] text-[#0A3653]"
                      : status === "Active"
                      ? "bg-[#D2FFBF] text-[#004C13]"
                      : "bg-[#FFE3E3] text-[#D82020]"
                  }`}
                >
                  {status}
                </div>
              )}
            </div>

            <p className="sm:text-[12px] lg:text-sm text-[#00000099]">{type}</p>
            <div className="flex items-center gap-2">
              <img src={gear_shift} className="w-5 h-5" />
              <p className="sm:text-[10px] lg:text-sm text-[#00000099]">
                {transmission}
              </p>
            </div>
          </div>

          <div className="flex sm:flex-col lg:flex-row  sm:items-start lg:items-center sm:gap-2 lg:gap-3 sm:text-[10px] lg:text-sm text-[#00000099] ">
            <div className="flex items-center justify-center gap-1 whitespace-nowrap">
              <img src={g17} className="w-5 h-5" />
              PB 95
            </div>
            <div className="flex items-center gap-1 whitespace-nowrap">
              <img src={air_conditioned} className="w-5 h-5" />
              Air Conditioner
            </div>
          </div>
        </div>
      </div>

      <div className="flex  flex-col items-end justify-between  gap-8">
        <div className="flex flex-col">
          <p className="font-semibold sm:text-sm lg:text-lg ">₦ 25</p>
          <p className="sm:text-[7px] lg:text-xs text-gray-400">per day</p>
        </div>
        <Link to={`/BookingDetails/${status}`}>
          {" "}
          <div className="mt-6 flex items-center justify-center font-inter px-2 py-2  lg:h-[40px] sm:w-[100px] lg:w-[150px]  bg-[#303030] text-white sm:text-[10px] lg:text-sm sm:rounded-[4px] lg:rounded-[12px] cursor-pointer">
            View Details
          </div>
        </Link>
      </div>
    </div>
  </>
);
export default function FinanceSection() {
  const [chartMargin, setChartMargin] = useState({
    top: 10,
    right: 30,
    left: 40,
    bottom: 0,
  });
  const user_Role = localStorage.getItem("role");
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        // Mobile margin
        setChartMargin({ top: 10, right: 10, left: 20, bottom: 0 });
      } else {
        // Desktop margin
        setChartMargin({ top: 10, right: 30, left: 40, bottom: 0 });
      }
    };

    handleResize(); // Set initial margin
    window.addEventListener("resize", handleResize); // Update on resize

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <div className="max-w-6xl sm:mx-5 lg:mx-auto  space-y-8 sm:mt-20 lg:mt-28">
      {/* Top Cards */}
      <div className="grid sm:grid-cols-1 p-6 lg:grid-cols-4 sm:gap-2 lg:gap-10 lg:px-4 border sm:border-[#A6A9ACB2] border-[#e6e4e4] sm:rounded-[5px] lg:rounded-[9px]">
        {[
          { title: "Total Revenue", value: "$ 9460000" },
          { title: "Average Revenue Per booking", value: "$ 5460000" },
          { title: "New Revenue", value: "$ 8460000" },
          { title: "Monthly Income", value: "$ 1460000" },
        ].map((item, idx) => (
          <div
            key={idx}
            className={` font-urbanist rounded-xl w-full my-4 sm:p-3 lg:p-2 flex flex-col justify-between gap-1 ${
              item.title == "Total Revenue"
                ? "bg-[#F0FAFF]"
                : item.title == "New Revenue"
                ? "bg-[#FFF5F0]"
                : item.title == "Monthly Income"
                ? "bg-[#F4FFF0]"
                : "bg-[#FFF0FF]"
            }`}
          >
            <div className="flex items-start w-full gap-1 ">
              <img src={targetrevenue} alt="icon" />
              <div className="flex flex-col items-start gap-1">
                <div className="text-xl font-bold">{item.value}</div>
                <div className={`text-[#000000]  font-semibold text-lg flex `}>
                  {item.title}
                </div>
              </div>
              {item.title === "Monthly Income" && (
                <select className=" w-24 text-xs border border-gray-300 font-medium rounded-md px-1 py-1 focus:outline-none">
                  <option>Monthly</option>
                  <option>Yearly</option>
                </select>
              )}
            </div>

            {item.title == "Total Revenue" ? (
              <div className="flex sm:items-end sm:justify-end lg:items-start lg:justify-start ">
                <button className="mt-auto bg-blue-500 text-white px-2 py-1 w-20 text-xs rounded-md hover:bg-blue-600">
                  Withdraw
                </button>
              </div>
            ) : (
              <p className="flex text-[#FF0000] font-inter font-semibold  items-center text-xs sm:pt-5 lg:pt-0 sm:justify-start lg:justify-end">
                <img src={Arrow_down} />
                -2.86 % &nbsp;
                <span
                  className={` font-medium ${
                    item.title === "Monthly Income"
                      ? "text-[#A0A0A0]"
                      : "text-[#000000]"
                  }`}
                >
                  {" "}
                  From Last Week
                </span>
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Earnings Chart */}
      <div className="bg-white rounded-[10px] max-w-6xl border border-[#C0C0C0]">
        <div className="flex justify-between p-6 items-center mb-4 ">
          <h2 className="text-xl font-semibold font-inter">Earnings</h2>
          {user_Role != "host" ? (
            <div className="flex  items-center justify-center gap-3">
              <div className="w-3 h-3 bg-[#006AFF] rounded-full"></div>
              <p className="text-base  font-inter text-[#656575]">Earnings</p>
            </div>
          ) : (
            ""
          )}

          <select className="border rounded-md p-2 text-sm font-semibold">
            <option>Year</option>
            <option>Month</option>
          </select>
        </div>

        <div className="h-80 rounded-[10px]  sm:p-2 lg:p-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={earningsData} margin={chartMargin}>
              <defs>
                <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#b0daf5" stopOpacity={1} />
                  <stop offset="95%" stopColor="#b0daf5" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                vertical={true}
                horizontal={false}
                stroke="rgba(101, 101, 117, 0.15)"
                strokeDasharray="" // solid
              />

              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => `CHF${value / 1000}k`} />
              <Tooltip formatter={(value) => `$${value}`} />

              <Area
                type="monotone"
                dataKey="earnings"
                stroke="#6366f1"
                fillOpacity={1}
                fill="url(#colorEarnings)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="max-w-full lg:p-6">
        {bookingsData.map((car, index) => (
          <BookingCard key={index} {...car} />
        ))}
      </div>
    </div>
  );
}
