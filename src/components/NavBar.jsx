import React, { useState, useEffect, useRef } from "react";
import logo2 from "../assets/logo.png";
import login_profile from "../assets/login_profile.png";
import { Menu, X, ChevronDown, ChevronUp } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currency, setCurrency] = useState("USD");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selected, setSelected] = useState();
  const menuRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  let forMobile = window.innerWidth < 768;

  let vehicleRelatedPaths = [
    "/viewAll",
    "/carDetail",
    "/Review",
    "/bookNow",
    "/BookingSummary",
    "/ConfirmBooking",
  ];
  let bookNowRelatedPaths = ["/bookNow", "/BookingSummary"];
  let ReviewRelatedPaths = ["/Review"];
  const bookingRelatedPaths = [
    "/BookingDetails/Active",
    "/BookingDetails/Completed",
    "/BookingDetails/Canceled",
     "/Booking/completed",
    "/Booking/canceled",
    "/Booking/Active",
  ];
   const bookingStatus = [
    "/Booking/completed",
    "/Booking/canceled",
    "/Booking/Active",
  ];
  const carRelatedPaths = [
    "/CustomerCarDetail",
    "/CustomerCarDetail/Add",
    "/CustomerCarDetail/Edit",
  ];
  const navbarCarRelatedPaths = ["/CustomerCarDetail"];
  const user_role = localStorage.getItem("role");
  let nav_Links;
  if (user_role == "host") {
    nav_Links = [
      { name: "Home", href: "/Host", title: "Home" },
      { name: "My Cars", href: "/ViewAllCars", title: "Cars" },
      { name: "My Bookings", href: "/Booking/Active", title: "My Bookings" },
      { name: "Finance", href: "/Finance", title: "Finance" },
      { name: "About Us", href: "/AboutUs", title: "About Us" },
      { name: "Contact Us", href: "/ContactUs", title: "Contact Us" },
    ];
  } else {
    nav_Links = [
      { name: "Home", href: "/", title: "Home" },

      { name: "Vehicles", href: "/viewAll", title: "Vehicles" },
      { name: "My Bookings", href: "/Booking/Active", title: "My Bookings" },
      // { name: "Finance", href: "/Finance", title: "Finance" },
      { name: "About Us", href: "/AboutUs", title: "About Us" },
      { name: "Contact Us", href: "/ContactUs", title: "Contact Us" },
    ];
  }
  const currencies = ["USD", "NGN"];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const isMobile = window.innerWidth < 768; 

    let current;

    if (isMobile) {
      let vehicleRelatedPaths = ["/viewAll", "/carDetail"];
      let bookNowRelatedPaths = ["/bookNow", "/BookingSummary"];
      let ReviewRelatedPaths = ["/Review"];
      if (vehicleRelatedPaths.includes(location.pathname)) {
        current = { name: "Cars" };
      } else if (ReviewRelatedPaths.includes(location.pathname)) {
        current = { name: "Reviews" };
      } else if (bookNowRelatedPaths.includes(location.pathname)) {
        current = { name: "Book now" };
      } else {
        current = nav_Links.find((link) => link.href === location.pathname);
      }
    } else {
      // 👉 Desktop-specific logic
      if (vehicleRelatedPaths.includes(location.pathname)) {
        current = nav_Links.find((link) => link.name === "Vehicles");
      } else if (bookingRelatedPaths.includes(location.pathname)) {
        current = nav_Links.find((link) => link.name === "My Bookings");
      }
      
      
      else if (navbarCarRelatedPaths.includes(location.pathname)) {
        current = nav_Links.find((link) => link.name === "My Cars");
      } else if (bookNowRelatedPaths.includes(location.pathname)) {
        current = { name: "Book Now" };
      } else if (ReviewRelatedPaths.includes(location.pathname)) {
        current = { name: "Reviews" };
      } else {
        current = nav_Links.find((link) => link.href === location.pathname);
      }
    }

    setSelected(current?.name || "");
  }, [location.pathname]);

  return (
    <div className="sm:bg-white lg:bg-[#000000D9] sm:text-black lg:text-white py-2 sm:px-4 lg:px-10 flex items-center justify-between fixed top-0 z-50 w-full mb-10 ">
      {/* Mobile Menu Icon */}
      <button
        className="md:hidden text-black z-50"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Centered Selected Text in Mobile */}
      <div className="absolute sm:block lg:hidden left-1/2 transform -translate-x-1/2 text-sm sm:text-xl font-bold text-white sm:text-black ">
        {location.pathname === "/BookingDetails/Active" ||
        location.pathname === "/BookingDetails/Completed" ||
        location.pathname === "/BookingDetails/Canceled"
          ? "Booking Details"
          : selected}
      </div>

      <img
        src={logo2}
        alt="profile"
        className=" cursor-pointer sm:hidden lg:block"
        onClick={() => {
          navigate("/");
        }}
      />

      <div className="sm:flex items-center justify-center w-12 h-12  border border-[#D1D5DB] rounded-[10px] lg:hidden">
        <img
          src={login_profile}
          alt="profile"
          className="w-10 h-10 object-cover rounded-full cursor-pointer"
          onClick={() => {
            navigate("/UserProfile");
          }}
        />
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex font-normal text-base items-center gap-8 text-white ml-auto">
        {nav_Links.map((link) => (
          <li key={link.name} className="cursor-pointer">
            <Link
              to={link.href}
              className={`${
                location.pathname === link.href ||
                (vehicleRelatedPaths.includes(location.pathname) &&
                  link.name === "Vehicles") ||
                (bookingRelatedPaths.includes(location.pathname) &&
                  link.name === "My Bookings") ||
                (carRelatedPaths.includes(location.pathname) &&
                  link.name === "My Cars")
                  ? "font-bold "
                  : "text-white"
              }`}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              {link.name}
            </Link>
          </li>
        ))}

        {/* Currency Dropdown */}
        <li className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="bg-gray-400 text-white rounded-full px-4 py-2 flex items-center gap-2 text-sm"
          >
            Currency: {currency}
            {showDropdown ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          {showDropdown && (
            <div className="absolute top-full mt-2 bg-gray-700 text-white text-sm rounded-md w-40 shadow-md z-50">
              {currencies.map((cur) => (
                <div
                  key={cur}
                  onClick={() => {
                    setCurrency(cur);
                    setShowDropdown(false);
                  }}
                  className="px-4 py-2 hover:bg-gray-500 cursor-pointer"
                >
                  {cur}
                </div>
              ))}
            </div>
          )}
        </li>

        {/* Login */}
        <li>
          <div
            className="sm:flex items-center justify-center gap-2  cursor-pointer "
            onClick={() => {
              navigate("/UserProfile");
            }}
          >
            <img
              src={login_profile}
              alt="profile"
              className="w-10 h-10 object-cover rounded-full "
            />
            <p className="text-[#FFFFFF] font-semibold text-lg">Mr.Tarek</p>
          </div>
        </li>
      </ul>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          ref={menuRef}
          className="absolute top-0 left-0 w-full h-screen bg-white z-40 px-4  md:hidden"
        >
          <div className="flex flex-row w-full items-center justify-between p-5 mt-8 ">
            <img
              src={logo2}
              alt="Logo"
              className="h-10 w-10 cursor-pointer"
              onClick={() => {
                navigate("/");
              }}
            />
            <div className="relative ">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="bg-gray-400 text-white rounded-full px-4 py-2 flex items-center gap-2 text-sm w-full justify-between"
              >
                Currency: {currency}
                {showDropdown ? (
                  <ChevronUp size={14} />
                ) : (
                  <ChevronDown size={14} />
                )}
              </button>
              {showDropdown && (
                <div className="absolute top-full mt-2 bg-gray-700 text-white text-sm rounded-md w-full shadow-md z-50">
                  {currencies.map((cur) => (
                    <div
                      key={cur}
                      onClick={() => {
                        setCurrency(cur);
                        setShowDropdown(false);
                      }}
                      className="px-4 py-2 hover:bg-gray-500 cursor-pointer"
                    >
                      {cur}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          {/* Mobile Nav Links */}
          <ul className="flex flex-col gap-4 text-black font-semibold">
            {nav_Links.map((link) => (
              <li key={link.name} className="w-full">
                <Link
                  to={link.href}
                  // className={`block w-full py-2 px-4 rounded-lg ${
                  //   location.pathname === link.href ||
                  //   (vehicleRelatedPaths.includes(location.pathname) &&
                  //     link.name === "Vehicles")
                  //     ? "bg-gray-100 text-black font-bold"
                  //     : "text-black"
                  // }`}
  className={`block w-full py-2 px-4 rounded-lg ${
                location.pathname === link.href ||
                (vehicleRelatedPaths.includes(location.pathname) &&
                  link.name === "Vehicles") ||
                (bookingRelatedPaths.includes(location.pathname) &&
                  link.name === "My Bookings") ||
                (carRelatedPaths.includes(location.pathname) &&
                  link.name === "My Cars")
                  ? "bg-gray-100 text-black font-bold"
                      : "text-black"
              }`}



                  onClick={() => {
                    setSelected(link.title);
                    setIsOpen(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Currency Dropdown (Mobile) */}
        </div>
      )}
    </div>
  );
};

export default NavBar;
