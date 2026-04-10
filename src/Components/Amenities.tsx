import { FaCar, FaWifi } from "react-icons/fa";
import { FaUtensils } from "react-icons/fa";


export default function Amenities() {
  const data = [
    {
      icon: <FaCar />,
      title: "Secure Stilt Parking",
      desc: "Dedicated, covered parking spaces for your vehicles with 24/7 CCTV surveillance.",
    },
    {
      icon: <FaUtensils />,
      title: "Modular Kitchen",
      desc: "Contemporary kitchen designs equipped with sleek cabinetry and optimized storage.",
    },
    {
      icon: <FaWifi />,
      title: "High-Speed Wi-Fi",
      desc: "Stay connected with pre-installed high-speed fiber internet, perfect for WFH.",
    },
  ];

  return (
    <section className="bg-gray-100 py-20 px-4">
      <div className="max-w-[1400px] mx-auto text-center">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800">
          World-Class Amenities
        </h2>

        <p className="mt-5 text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
          Thoughtfully curated features to provide you with a seamless and comfortable lifestyle.
        </p>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 lg:gap-16">
          
          {data.map((item, index) => (
            <div
              key={index}
            className="bg-white rounded-2xl shadow-md px-8 py-10 min-h-[230px] text-left hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-50 text-blue-600 text-2xl">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="mt-4 text-xl md:text-xl font-bold text-gray-800">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-gray-600 text-base font-semibold leading-relaxed ">
                {item.desc}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}