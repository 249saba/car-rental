import React from "react";
import customerImg from "../assets/customer.png";
import location from "../assets/location.png";
import car from "../assets/car.png";
import wallet from "../assets/wallet.png";

const BenefitsSection = () => {

  return (
    <div className="sm:py-24 lg:py-16 px-8 bg-white">
      {/* Top 3 Features */}
      <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-8 text-center mb-16">
        <div>
          <img src={location} className="mx-auto w-10 h-10 text-black mb-2" />
          <h3 className="font-bold text-lg">Availability</h3>
          <p className="text-sm text-[#000000] mt-1">
            Lorem ipsum dolor sit amet consectetur. Dignissim amet sollicitudin
            arcu gravida.
          </p>
        </div>
        <div>
          <img src={car} className="mx-auto w-10 h-10 text-black mb-2" />
          <h3 className="font-bold text-lg">Comfort</h3>
          <p className="text-sm text-[#000000] mt-1">
            Lorem ipsum dolor sit amet consectetur. Massa nisi ut morbi
            adipiscing tempus.
          </p>
        </div>
        <div>
          <img src={wallet} className="mx-auto w-10 h-10 text-black mb-2" />
          <h3 className="font-bold text-lg">Savings</h3>
          <p className="text-sm text-[#000000] mt-1">
            Lorem ipsum dolor sit amet consectetur. In vel non ornare elementum
            at duis ultricies.
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid sm:grid-cols-1 lg:grid-cols-2 sm:gap-2 lg:gap-10 items-center">
        {/* Left Image */}
        <div className="w-full flex items-center justify-center">
          <img
            src={customerImg}
            alt="Customer"
            className="rounded-xl sm:w-full lg:w-2/3 h-auto object-cover"
          />
        </div>

        {/* Right Text List */}
        <div className="space-y-6">
          {[
            {
              title: "Erat at semper",
              desc: "Lorem ipsum dolor sit amet consectetur. Justo enim sagittis diam molestie elit mi feugiat pellentesque pharetra.",
            },
            {
              title: "Urna nec vivamus risus duis arcu",
              desc: "Lorem ipsum dolor sit amet consectetur. Phasellus ut porttitor volutpat netus sit purus mi eget ipsum.",
            },
            {
              title: "Lobortis euismod imperdiet tempus",
              desc: "Lorem ipsum dolor sit amet consectetur. Lectus eget eget pellentesque congue elementum vel aenean ut elit.",
            },
            {
              title: "Cras nulla aliquet nam eleifend amet et",
              desc: "Lorem ipsum dolor sit amet consectetur. Aliquam lacus facilisi feugiat sit ac sapien.",
            },
          ].map((item, index) => (
            <div className="flex flex-col" key={index}>
              <div  className="flex items-start gap-4">
                <div className="h-7 w-7 rounded-full bg-black text-white flex items-center justify-center font-semibold text-sm ">
                  {index+1}
                </div>
                <h4 className="font-bold sm:text-[13px] lg:text-base mb-1">{item.title}</h4>
              
              
              </div>
              <p className="sm:text-[11px] lg:text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BenefitsSection;
