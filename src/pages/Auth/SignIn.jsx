import React, { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import signup_bg from "../../assets/signup_bg.png";
import signup_car from "../../assets/signup_car.png";
import { useNavigate } from "react-router-dom";

function SignIn() {
  const [showPassword, setShowPassword] = useState(true);
  const navigate = useNavigate();
  const handleSignUp = (e) => {
    e.preventDefault();
    let user_role = localStorage.getItem("role");
    if (user_role === "host") {
      navigate("/Host");
    } else if(user_role === "customer") {
      navigate("/");
    }
  };
  return (
    <div className="content-container overflow-hidden min-h-screen ">
      <div className="grid sm:grid-cols-1 lg:grid-cols-2 min-h-screen items-center justify-center">
        <div
          className="pt-20 pb-10 sm:p-5  lg:p-20 bg-[#303030] w-full h-full "
          style={{
            backgroundColor: "rgba(48, 48, 48, 0.09)",
            color: "#000000",
          }}
        >
          <div className="sm:w-[100%] lg:w-full flex flex-col ">
            <p className="text-[#000000] font-medium text-4xl pt-4">
              Welcome back!
            </p>
            <p className="pt-2">Sign In into your account.</p>

            <form className="flex flex-col gap-3 pt-5">
              {/* Email Field */}
              <div className="flex flex-col gap-2 bg-transparent">
                <label
                  htmlFor="email"
                  className="font-normal text-xl text-[#000000]"
                >
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="imane23@gmail.com"
                  className="border border-solid border-[#A6A9ACB2] rounded-[10px] h-[50px] sm:w-[100%] lg:w-[380px] text-[#000000] font-medium px-3 bg-transparent"
                />
              </div>

              <div className="flex flex-col gap-2 bg-transparent">
                <label
                  htmlFor="password"
                  className="font-normal text-xl text-[#000000]"
                >
                  Password
                </label>
                <div className="relative sm:w-[100%] lg:w-[380px]">
                  <input
                    name="password"
                    type={showPassword ? "password" : "text"}
                    placeholder="Password"
                    className="border border-solid border-[#A6A9ACB2] rounded-[10px] h-[50px] w-full text-[#000000] font-medium px-3 pr-10 bg-transparent"
                  />
                  <div
                    className="absolute top-1/2 right-3 transform -translate-y-1/2 cursor-pointer"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? (
                      <AiOutlineEyeInvisible size={20} color="#000" />
                    ) : (
                      <AiOutlineEye size={20} color="#000" />
                    )}
                  </div>
                </div>
              </div>

              <button
                className="bg-[#303030] rounded-[12px] h-[50px] text-[#FFFFFF] font-medium text-lg sm:w-[100%] lg:w-[380px] mt-10"
                onClick={handleSignUp}
              >
                Sign In
              </button>
            </form>
            <div className="sm:absolute sm:bottom-16 lg:hidden">
              <div className=" text-center  sm:pl-10 lg:pl-12  text-black sm:text-left">
                Don’t have an account?
                <span
                  className="font-bold text-md cursor-pointer text-[#303030] ml-1"
                  onClick={() => navigate("/signup")}
                >
                  Sign up
                </span>
              </div>
            </div>
                <div className="sm:hidden lg:block ">
              <div className=" text-center  my-20 sm:pl-10 lg:pl-12  text-black sm:text-left">
                Don’t have an account?
                <span
                  className="font-bold text-md cursor-pointer text-[#303030] ml-1"
                  onClick={() => navigate("/signup")}
                >
                  Sign up
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className=" hidden lg:flex items-center justify-center relative h-screen w-full">
          <img src={signup_car} className="z-30 absolute right-0 " />
          <img src={signup_bg} className="z-10 absolute  right-0 " />
        </div>
      </div>
    </div>
  );
}

export default SignIn;
