import map from "../assets/footer_map.png";
import mail from "../assets/footer_mail.png";
import phone from "../assets/footer_phone.png";
import footer_fb from "../assets/footer_fb.png";
import footer_insta from "../assets/footer_insta.png";
import footer_car from "../assets/footer_car.png";
import footer_x from "../assets/footer_x.png";
import footer_yt from "../assets/footer_yt.png";
import { Link } from "react-router-dom";
const Footer = () => {
  const footer = [
    { label: "Home", link: "/" },
    { label: "Vehicles", link: "/" },
    { name: "About Us", link: "/AboutUs" },
    { name: "Contact Us", link: "/ContactUs"},
  ];
  return (
    <footer className="bg-white text-[#000000] sm:px-4 lg:px-6 pt-12 overflow-hidden">
      <div className="lg:max-w-7xl lg:mx-auto space-y-10 overflow-hidden">
        {/* Top row - Branding + Contact Info */}
        <div className="grid sm:grid-cols-1 lg:grid-cols-4  justify-between items-start gap-10">
          <div className="flex items-center justify-between sm:border-b sm:border-b-[#F1F1F1] lg:border-b-0">
          <div className="flex items-center gap-3">
            <img src={footer_car} className="h-10 w-10" />
            <span className="text-lg font-semibold sm:whitespace-nowrap lg:whitespace-normal">Car Rental</span>
          </div>
          <div className="sm:flex lg:hidden gap-2 text-lg items-center">
            <div className="bg-[#000000] w-7 h-7 rounded-full flex items-center justify-center">
              <img src={footer_fb} className=" "/>
            </div>
            <div className="bg-[#000000] w-7 h-7 rounded-full flex items-center justify-center">
              <img src={footer_insta} className=" " />
            </div>
            <div className="bg-[#000000] w-7 h-7  rounded-full flex items-center justify-center">
              <img src={footer_x} className=" "/>
            </div>
            <div className="bg-[#000000] w-7 h-7  rounded-full flex items-center justify-center">
              <img src={footer_yt} className=" "/>
            </div>
          </div>
          </div>
        

          <div className="flex items-start gap-3">
            <div className="bg-[#FF9E0C] w-8 h-8 rounded-full flex items-center justify-center">
              <img src={map} className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm ">Address</p>
              <p className="text-sm font-semibold">
                Oxford Ave. Cary, NC 27511
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="bg-[#FF9E0C] w-8 h-8 rounded-full flex items-center justify-center">
              <img src={mail} className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm ">Email</p>
              <p className="text-sm font-semibold">nwigor@yahoo.com</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="bg-[#FF9E0C] w-8 h-8 rounded-full flex items-center justify-center">
              <img src={phone} className="w-4 h-4" />
            </div>

            <div>
              <p className="text-sm ">Phone</p>
              <p className="text-sm font-semibold">+537 547-6401</p>
            </div>
          </div>
        </div>

        {/* Middle row - Social Icons + Links */}
        <div className="lg:grid sm:flex sm:flex-row lg:grid-cols-4  lg:items-center lg:justify-start sm:justify-between ">
          {/* Social Icons */}
          <div className="sm:hidden lg:flex gap-5 text-lg pt-10">
            <div className="bg-[#000000] w-8 h-8 rounded-full flex items-center justify-center">
              <img src={footer_fb} />
            </div>
            <div className="bg-[#000000] w-8 h-8 rounded-full flex items-center justify-center">
              <img src={footer_insta} />
            </div>
            <div className="bg-[#000000] w-8 h-8 rounded-full flex items-center justify-center">
              <img src={footer_x} />
            </div>
            <div className="bg-[#000000] w-8 h-8 rounded-full flex items-center justify-center">
              <img src={footer_yt} />
            </div>
          </div>
          <div className="sm:flex sm:order-2 lg:order-1 lg:block ">
            <div className="flex flex-col items-start lg:px-12 justify-start ">
              <h3 className="font-semibold mb-2">Useful links</h3>
              <ul className="sm:space-y-2 lg:space-y-1 text-sm">
                <li className="cursor-pointer"><Link to={"/AboutUs"}>About us</Link></li>
                <li className="cursor-pointer"><Link to={"/ContactUs"}>Contact us</Link></li>

              </ul>
            </div>
          
          </div>
          <div className="flex sm:order-1 lg:order-2 flex-col sm:items-end sm:justify-end lg:items-start lg:pl-12 lg:justify-start ">
              <h3 className="font-semibold mb-2">Vehicles</h3>
              <ul className="sm:space-y-2 lg:space-y-1 text-sm">
                <li>Sedan</li>
                <li>Cabriolet</li>
                <li>Pickup</li>
                <li>Minivan</li>
                <li>SUV</li>
              </ul>
            </div>
        </div>

        {/* Bottom Copyright */}
        <div className="text-center sm:text-[10px] lg:text-sm text-gray-500 py-6  flex items-center justify-center">
          &copy; Copyright Car Rental 2024. Design by Figma.guru
        </div>
      </div>
    </footer>
  );
};

export default Footer;
