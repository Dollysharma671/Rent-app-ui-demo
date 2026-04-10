import { FaWhatsapp } from "react-icons/fa";

const PropertyPage = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50 py-10 px-4 md:px-16">
      
      {/* Container */}
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden">
        
        {/* Image */}
        <div className="relative">
          <img
            src="/src/assets/room.jpg"
            alt=""
            className="w-full h-[250px] md:h-[400px] object-cover"
          />

          {/* Overlay badge */}
          <span className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
            NEWLY CONSTRUCTED
          </span>
        </div>

        {/* Content */}
        <div className="p-6 md:p-10">
          
          {/* Title + Price */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            
            <h1 className="text-2xl md:text-4xl font-bold text-gray-800">
              1RK Studio - Village Tikawali
            </h1>

            <span className="text-green-600 text-xl md:text-2xl font-bold">
              ₹6,000/month
            </span>

          </div>

          {/* Address */}
          <p className="text-gray-500 mt-2">
            📍 Near Royal Gym, Faridabad
          </p>

          {/* Description */}
          <p className="mt-5 text-gray-600 leading-relaxed">
            Spacious and well-designed 1RK studio apartment located in a prime area near Royal Gym. 
            Ideal for working professionals and students. Enjoy modern interiors, good ventilation, 
            and a peaceful environment.
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            
            <div className="bg-gray-100 p-4 rounded-xl text-center">
              🛏 1 Bed
            </div>

            <div className="bg-gray-100 p-4 rounded-xl text-center">
              🛁 1 Bath
            </div>

            <div className="bg-gray-100 p-4 rounded-xl text-center">
              📐 400 Sq.ft
            </div>

            <div className="bg-gray-100 p-4 rounded-xl text-center">
              🚗 Parking
            </div>

          </div>

          {/* Button */}
          <div className="mt-8">
            
            <a href="whatsapp://send?phone=91999732900&text=Hi%20I%20am%20interested">
              <button className="w-full md:w-auto bg-green-500 text-white px-8 py-3 rounded-xl text-lg font-semibold flex items-center justify-center gap-2 hover:bg-green-600 transition">
                <FaWhatsapp />
                Contact on WhatsApp
              </button>
            </a>

          </div>

        </div>
      </div>

    </div>
  );
};

export default PropertyPage;