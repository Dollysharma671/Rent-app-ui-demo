import Navbar from "../Components/Navbar";
// import hero from "../assets/hero.jpg";
import room2 from "../assets/room2.jpg";
import { FaWhatsapp } from "react-icons/fa";
import StatsStrip from "../Components/StatsStrip";
import Amenities from "../Components/Amenities";
import Highlights from "../Components/Highlights";
import Location from "./Location";
import PropertyDetails from "./PropertyDetails";
import Footer from "../Components/Footer";

const Home = () => {
  return (
    <div className="w-full min-h-screen pt-16">
      <Navbar />

      {/* Hero */}
      <div
        className="w-full h-[75vh] sm:h-[75vh] md:h-[80vh] bg-cover bg-center"
        style={{ backgroundImage: `url(${room2})` }}
      >
        {/* Overlay */}
        <div className="w-full h-full bg-black/40 flex items-center justify-center px-5">
          <div className="text-center text-white w-full max-w-xs md:max-w-4xl">
            {/* Badge */}
            <div className="flex justify-center">
              <span className="bg-blue-500 px-5 py-1 rounded-full text-[16px] md:text-sm font-bold tracking-wide">
                NEWLY CONSTRUCTED
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-[30px] sm:text-3xl md:text-5xl lg:text-6xl font-bold mt-5 md:mt-6 leading-snug md:leading-tight">
              Premium 1RK Studios | Direct from Owner | Zero Brokerage
            </h1>

            {/* Subtext */}
            <p className="mt-4 md:mt-5 text-[19px] sm:text-base md:text-lg text-gray-200 leading-relaxed max-w-2xl mx-auto">
              Experience luxury living designed for the modern professional.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-7 md:mt-8">
              <button className="w-full sm:w-auto bg-gray-100 text-black py-3.5 px-6 md:px-8 rounded-xl font-semibold hover:bg-gray-200 transition duration-300">
                View Details
              </button>

              <a
                href="https://wa.me/919891584201?text=Hi%20I%20am%20interested%20in%20your%201RK%20studio"
                onClick={(e) => {
                  e.preventDefault(); 
                  window.open(
                    "whatsapp://send?phone=919891584201&text=Hi%20I%20am%20interested%20in%20your%201RK%20studio",
                    "_self",
                  );
                }}
                className="w-full sm:w-auto"
              >
                <button className="w-full bg-green-500 py-3.5 px-6 md:px-8 rounded-xl text-base md:text-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#42f5b9] transition duration-300">
                  <FaWhatsapp className="text-xl" />
                  Contact on WhatsApp
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>

      <StatsStrip />
      <section id="amenities">
        <Amenities />
      </section>
       <section id="property">
        <PropertyDetails />
      </section>

      <Highlights />
      <section id="location">
  <Location />
</section>
<Footer/>
    </div>
  );
};

export default Home;
