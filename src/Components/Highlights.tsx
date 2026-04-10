import { FaCheckCircle, FaWhatsapp } from "react-icons/fa";
import room from "../assets/room.jpg";
export default function Highlights() {
  return (
    <section className="bg-sky-50 py-16 px-4">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Image */}
        <div>
          <img
            src={room}
            alt="interior"
            className="w-full h-full object-cover rounded-3xl shadow-md"
          />
        </div>

        {/* Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Designed for Young Professionals
          </h2>

          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-3">
              <FaCheckCircle className="text-blue-600 mt-1" />
              <p className="text-gray-700 text-base">
                <span className="font-semibold">Brand New Construction:</span>{" "}
                Be the first to live in these modern studios.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <FaCheckCircle className="text-blue-600 mt-1" />
              <p className="text-gray-700 text-base">
                <span className="font-semibold">Privacy Guaranteed:</span>{" "}
                Independent 1RK units with private balconies.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <FaCheckCircle className="text-blue-600 mt-1" />
              <p className="text-gray-700 text-base">
                <span className="font-semibold">Prime Location:</span> Close to
                business hubs, cafes, and public transport.
              </p>
            </div>
          </div>

          {/* Button */}
          <div className="mt-8">
            <a
              href="https://wa.me/91XXXXXXXXXX"
              // target="_blank"
              rel="noopener noreferrer"
            >
              <button
                onClick={() => {
                  window.open(
                    "whatsapp://send?phone=91999732900&text=Hi%20I%20want%20to%20schedule%20a%20visit",
                    "_self",
                  );
                }}
                className="bg-green-500 text-white px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:bg-green-600 transition"
              >
                <FaWhatsapp />
                Schedule a Visit
              </button>
              
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
