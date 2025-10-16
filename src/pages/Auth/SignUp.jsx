import React, { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import signup_bg from "../../assets/signup_bg.png";
import drop_downArrow from "../../assets/drop_downArrow.png";
import signup_car from "../../assets/signup_car.png";
import { useNavigate } from "react-router-dom";
import "../../App.css"
function SignUp() {
  const [showPassword, setShowPassword] = useState(true);
  const [role, setRole] = useState(""); 
  const navigate = useNavigate();
  const handleSignUp = (e) => {
    e.preventDefault();
    localStorage.setItem("role", role);
    if (role === "host") {
      navigate("/Host");
    } else if(role === "customer") {
      navigate("/");
    }

  };
  const handleRoleChange = (e) => {
    setRole(e.target.value); 
  };
  return (
  <div className="content-container overflow-hidden min-h-screen">
       <div className="grid sm:grid-cols-1 lg:grid-cols-2  font-poppins min-h-screen items-center justify-center">
        <div
          className="pt-20 pb-10 sm:px-5  lg:p-20  bg-[#303030] w-full h-full"
          style={{
            backgroundColor: "rgba(48, 48, 48, 0.09)",
            color: "#000000",
          }}
        >
          <div className="sm:w-[100%] lg:w-full  flex flex-col">
            <p className="text-[#000000] font-medium sm:text-2xl lg:text-4xl pt-4">
              Create an account
            </p>
            <p className="pt-2">Let’s create your account</p>

            <form className="flex flex-col gap-3 pt-5">
            
              <div className="flex flex-col gap-2 bg-transparent">
                <label
                  htmlFor="email"
                  className="font-normal text-xl text-[#000000]"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="imane23@gmail.com"
                  className="border border-solid border-[#A6A9ACB2]  lg:opacity-[39%] rounded-[10px] h-[50px] sm:w-[100%] lg:w-[380px] text-[#000000] font-medium px-3 bg-transparent"
                />
              </div>

              <div className="flex flex-col gap-2 bg-transparent">
                <label
                  htmlFor="username"
                  className="font-normal text-xl text-[#000000]"
                >
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  placeholder="imane2323"
                  className="border border-solid border-[#A6A9ACB2] lg:opacity-[39%] rounded-[10px] h-[50px] sm:w-[100%] lg:w-[380px] text-[#000000] font-medium px-3 bg-transparent"
                />
              </div>
         
              <div className="relative sm:w-[100%] lg:w-[380px] space-y-2">
                <label
                  htmlFor="role"
                  className="font-normal text-xl text-[#000000] "
                >
                  Choose Role
                </label>
                <select
                  id="role"
                  style={{ color: "rgba(0, 0, 0, 0.39)" }}
                  placeholder="Select Role"
                  className="appearance-none placeholder:text-black border border-solid border-[#A6A9ACB2] rounded-[10px] h-[50px] font-medium w-full  lg:opacity-[39%] px-3 pr-10 bg-transparent"
                  value={role} 
                  onChange={handleRoleChange}
                >
                  <option value="" disabled className="lg:opacity-[39%]">
                    Select Role
                  </option>
                  <option value="customer">As a Customer</option>
                  <option value="host">As a Host</option>
                </select>

              

                <img
                  src={drop_downArrow}
                  className="pointer-events-none absolute top-[45%]  right-3  text-[#000000] opacity-40"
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
                    className="border border-solid lg:opacity-[39%] border-[#A6A9ACB2] rounded-[10px] h-[50px] w-full text-[#000000] font-medium px-3 pr-10 bg-transparent"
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

            
              <div className="flex flex-col gap-2 bg-transparent">
                <label
                  htmlFor="confirm_password"
                  className="font-normal text-xl text-[#000000]"
                >
                  Confirm Password
                </label>
                <div className="relative sm:w-[100%] lg:w-[380px]">
                  <input
                    name="confirm_password"
                    type={showPassword ? "password" : "text"}
                    placeholder="Confirm your password"
                    className="border border-solid lg:opacity-[39%] border-[#A6A9ACB2] rounded-[10px] h-[50px] w-full text-[#000000] font-medium px-3 bg-transparent"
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
                className="bg-[#303030] rounded-[12px] h-[50px] text-[#FFFFFF] font-medium text-lg sm:w-[100%]  lg:w-[380px] mt-10"
                onClick={
                 handleSignUp}
              >
                Sign Up
              </button>
            </form>
            <p className="pt-16 sm:pl-12 ">
              Already have an account?
              <a
                className="font-bold text-md cursor-pointer"
                onClick={() => {
                  navigate("/signin");
                }}
              >
                {" "}
                Sign In
              </a>
            </p>
          </div>
        </div>
        <div className="sm:hidden lg:flex items-center justify-center relative h-screen w-full ">
          <img src={signup_car} className="z-30 absolute top-10 right-0 " />
          <img src={signup_bg} className="z-10 absolute top-2 right-0 " />
        </div>
      </div>
  </div>
   
   
  );
}

export default SignUp;
