import comma from "../assets/comma.png";
import about1 from "../assets/about1.png";
import about2 from "../assets/about2.png";
import about3 from "../assets/about3.png";

export default function AboutUs() {
  const about_data = [
    {
      content:
        "Et aliquet netus at sapien pellentesque mollis nec dignissim maecenas. Amet erat volutpat quisque odio purus feugiat. In gravida neque ",
      img: about1,
      name: "Kuphal LLC",
      last_name: "Emanuel Boyle",
    },
    {
      content:
        "Purus consectetur varius quis urna phasellus enim mattis. Sem tincidunt tortor nunc egestas amet adipiscing ligula ",
      img: about2,
      name: "Glover - Orn",
      last_name: "River Graves",
    },
    {
      content:
        "Quam neque odio urna euismod felis. Sit egestas magna in quisque famesdapibus quis sapien magna. Nisl non eget sit pellentesque tristique et",
      img: about3,
      name: "Haag LLC",
      last_name: "Ryder Malone",
    },
  ];
  return (
    <div className="bg-white text-[#1F1F1F] sm:px-4 lg:px-20  py-12 lg:mx-auto space-y-6 lg:mt-28">
      <div className="text-center space-y-2 sm:hidden lg:block">
        <h1 className="text-3xl lg:text-4xl font-bold ">About Us</h1>
        <p className="text-sm text-gray-500">
          Home /<span className="text-black">About Us</span>{" "}
        </p>
      </div>

      <div className="space-y-4 text-sm md:text-base leading-relaxed">
        <p>This is the About Us page for Rent N Zoomng.com</p>

        <div>
          <h2 className=" text-lg mb-1">About Us – Rent N Zoom NG</h2>
          <p>
            Welcome to Rent N Zoom NG – Your Premier Private Car Rental
            Marketplace
            <br />
            At Rent N Zoom NG, we connect private car owners with individuals
            and tourists looking to rent high-quality vehicles for their
            transportation needs. Our platform is designed to offer a seamless,
            secure, and convenient experience for both car owners and renters,
            ensuring access to a wide selection of well-maintained, stylish, and
            reliable vehicles.
          </p>
        </div>

        <div>
          <h2 className="text-lg mb-1">Our Mission</h2>
          <p>
            Our mission is to redefine car rental in Nigeria by providing a
            trusted marketplace where car owners can monetize their vehicles
            effortlessly, and renters can access top-tier cars without the
            hassle of traditional rental services.
            <br />
            Whether you’re a tourist exploring the city, a business executive
            needing a luxury ride, or an individual looking for a premium rental
            experience, Rent N Zoom NG is here to serve you.
          </p>
        </div>

        <div>
          <h2 className=" text-lg mb-1">How It Works</h2>
          <p>
            <span>For Vehicle Owners:</span> List your car on our platform and
            earn passive income while maintaining full control over its
            availability.
            <br />
            <span>For Renters:</span> Browse a curated selection of cars, book
            your ideal vehicle, and enjoy a hassle-free rental experience.
          </p>
        </div>

        <div>
          <h2 className="text-lg mb-1">Our Commitment to Quality & Security</h2>
          <p>
            We uphold high standards to ensure safety, reliability, and peace of
            mind for all users. Every listed vehicle must meet the following
            requirements:
          </p>
          <ul className="list-none space-y-1 mt-2">
            <li>
              ✅ <span>Comprehensive insurance</span> – All cars must have
              current and verifiable comprehensive insurance coverage.
            </li>
            <li>
              ✅ <span>Model Year & Condition</span> – Vehicles must be 2012 or
              newer, unless they are classic or vintage models in pristine
              condition.
            </li>
            <li>
              ✅ <span>Owner Accessibility</span> – Vehicle owners must be
              reachable by our team whenever their attention is needed regarding
              their cars.
            </li>
          </ul>
        </div>

        <div>
          <h2 className=" text-lg mb-1">Why Choose Rent N Zoom NG?</h2>
          <ul className="list-none space-y-1">
            <li>
              ✓ Wide Selection of Vehicles – From luxury sedans and SUVs to
              classic vintage cars, we offer a variety of options.
            </li>
            <li>
              ✓ Convenient & User-Friendly – Our platform makes it easy to list,
              browse, and book vehicles in just a few clicks.
            </li>
            <li>
              ✓ Security & Trust – We verify all listings and ensure that cars
              meet our stringent requirements.
            </li>
            <li>
              ✓ Earnings for Car Owners – Monetize your vehicle effortlessly
              while maintaining control over its usage.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg mb-1">Join the Rent N Zoom NG Community</h2>
          <p>
            Whether you’re a vehicle owner looking to earn extra income or a
            renter searching for the perfect ride, Rent N Zoom NG is your
            trusted partner for premium private car rentals. Experience
            flexibility, convenience, and excellence with every ride.
          </p>
        </div>

        <div className="">
          <p className="my-3">
            🚗 <span>Ready to get started?</span>
          </p>
          <p>Vehicle Owners – List Your Car Today</p>
          <p>Renters – Find Your Perfect Ride</p>
          <p>
            For inquiries or support, feel free to contact our team anytime. We
            look forward to serving you!
          </p>
        </div>

        <p className="text-black font-medium">
          📍 Rent N Zoom NG – Drive the Experience! 🚀
        </p>
      </div>
      <div className="pt-10 mb-5 w-full items-center justify-center sm:hidden lg:flex flex-col px-4">
        <p className="font-bold text-2xl sm:text-4xl text-black text-center">
          Reviews from our customers
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center sm:my-20 lg:my-10  gap-8 sm:gap-4 w-full">
          {about_data?.map((item, index) => (
            <div
              key={index}
              className="flex flex-col gap-5  text-center sm:w-auto rounded-[20px] bg-[#F9F9F9]"
            >
              <div className="px-10 py-4"><img src={comma} className="w-6 h-6 " /></div>
              
              <p className="text-sm sm:text-base font-medium text-center pb-5 px-5 w-[350px] h-[150px]">{item?.content}</p>

              <div className="flex flex-col items-center bg-[#303030]  w-[350px] py-5 rounded-br-[15px] rounded-bl-[15px]">
                <img src={item.img} className="w-16 h-16 rounded-full -mt-14" />
                <p className="text-[#FFFFFF99] mt-2">{item.name}</p>
                <p className="text-[#FFFFFF]">{item.last_name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
