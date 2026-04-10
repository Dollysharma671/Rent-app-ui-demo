import { useNavigate } from "react-router-dom";
import room1 from "../assets/room.jpg";
import room2 from "../assets/room2.jpg";
import room3 from "../assets/room3.jpg"
import room4 from "../assets/room4.jpg"
import room5 from "../assets/room5.jpg"
import hero from "../assets/hero.jpg"

const properties = [
  {
    id: 1,
    title: "1RK Studio - Village Tikawali",
    address: "Near Royal Gym, Faridabad",
    beds: 1,
    baths: 1,
    area: "400",
    parking: "Available",
    price: "₹6,000/month",
    image: room1,
  },
  {
    id: 2,
    title: "Premium 1RK - Tikawali",
    address: "Near Royal Gym, Faridabad",
    beds: 1,
    baths: 1,
    area: "450",
    parking: "Available",
    price: "₹7,000/month",
    image: room2,
  },
  {
    id: 3,
    title: "Luxury 1RK - Tikawali",
    address: "Near Royal Gym, Faridabad",
    beds: 1,
    baths: 1,
    area: "500",
    parking: "Available",
    price: "₹8,000/month",
    image: room3,
  },
  {
    id: 4,
    title: "Modern 1RK Studio",
    address: "Near Royal Gym, Faridabad",
    beds: 1,
    baths: 1,
    area: "420",
    parking: "Available",
    price: "₹6,500/month",
    image: room4,
  },
  {
    id: 5,
    title: "Furnished 1RK",
    address: "Near Royal Gym, Faridabad",
    beds: 1,
    baths: 1,
    area: "480",
    parking: "Available",
    price: "₹7,500/month",
    image: room5,
  },
  {
    id: 6,
    title: "Budget 1RK",
    address: "Near Royal Gym, Faridabad",
    beds: 1,
    baths: 1,
    area: "350",
    parking: "Available",
    price: "₹5,500/month",
    image: hero,
  },
];

const PropertyDetails = () => {
  const navigate = useNavigate();

  return (
    <section id="property" className="w-full py-12 px-4 md:px-10 bg-gray-50">
      
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
        Property Details
      </h2>

      {/* GRID CHANGE HERE 👇 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        
        {properties.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
          >
            
            <img
              src={item.image}
              alt=""
              className="w-full h-52 object-cover"
            />

            <div className="p-4">
              
              <h3 className="font-semibold text-gray-800">
                {item.title}
              </h3>

              <p className="text-sm text-gray-500">
                {item.address}
              </p>

              <div className="flex flex-wrap gap-3 text-sm text-gray-500 mt-2">
                <span>{item.beds} beds</span>
                <span>{item.baths} baths</span>
                <span>{item.area} Sq.ft</span>
                <span>{item.parking}</span>
              </div>

              <div className="flex items-center justify-between mt-4 gap-3">
  
  <p className="text-green-600 font-bold text-lg">
    {item.price}
  </p>

  <button
    onClick={() => navigate(`/property/${item.id}`)}
    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 whitespace-nowrap"
  >
    View Details
  </button>

</div>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default PropertyDetails;