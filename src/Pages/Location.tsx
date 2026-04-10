// // const Location = () => {
// //   return (
// //     <section id="location" className="w-full py-12 px-4 md:px-10">
      
// //       <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
// //         Our Location
// //       </h2>

// //       {/* Map */}
// //       <div className="w-full h-[300px] md:h-[450px] rounded-2xl overflow-hidden shadow-lg">
// //         <iframe
// //           src="https://www.google.com/maps?q=Village+Tikawali+near+Royal+Gym+Faridabad&output=embed"
// //           width="100%"
// //           height="100%"
// //           style={{ border: 0 }}
// //           allowFullScreen=""
// //           loading="lazy"
// //         ></iframe>
// //       </div>

// //       {/* Open in Maps Button */}
// //       <div className="flex justify-center mt-6">
// //         <a
// //           href="https://www.google.com/maps?q=Village+Tikawali+near+Royal+Gym+Faridabad"
// //           target="_blank"
// //           rel="noopener noreferrer"
// //           className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
// //         >
// //           Open in Google Maps
// //         </a>
// //       </div>

// //     </section>
// //   );
// // };

// // export default Location;


// // const Location = () => {
// //   // 👉 Replace with your exact coordinates (recommended)
// //   const lat = 28.4089;
// //   const lng = 77.3210;

// //   return (
// //     <section id="location" className="w-full py-12 px-4 md:px-10">
      
// //       <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
// //         Our Location
// //       </h2>

// //       {/* Map */}
// //       <div className="w-full h-[300px] md:h-[450px] rounded-2xl overflow-hidden shadow-lg">
// //         <iframe
// //           src={`https://www.google.com/maps?q=${lat},${lng}&output=embed`}
// //           width="100%"
// //           height="100%"
// //           style={{ border: 0 }}
// //           allowFullScreen=""
// //           loading="lazy"
// //         ></iframe>
// //       </div>

// //       {/* Buttons */}
// //       <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
        
// //         {/* Open Map */}
// //         <button
// //           onClick={() => {
// //             window.open(
// //               `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
// //               "_blank"
// //             );
// //           }}
// //           className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
// //         >
// //           Open Exact Location
// //         </button>

// //         {/* Get Directions */}
// //         <button
// //           onClick={() => {
// //             window.open(
// //               `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
// //               "_blank"
// //             );
// //           }}
// //           className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition"
// //         >
// //           Get Directions
// //         </button>

// //       </div>

// //     </section>
// //   );
// // };

// // export default Location;

// const Location = () => {
//   // 📍 Tikawali, Faridabad (near Royal Gym)
//   const lat = 28.4095;
//   const lng = 77.3220;

//   return (
//     <section id="location" className="w-full py-12 px-4 md:px-10">
      
//       <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
//         Our Location
//       </h2>

//       {/* Map */}
//       <div className="w-full h-[300px] md:h-[450px] rounded-2xl overflow-hidden shadow-lg">
//         <iframe
//           src={`https://www.google.com/maps?q=${lat},${lng}&output=embed`}
//           width="100%"
//           height="100%"
//           style={{ border: 0 }}
//           allowFullScreen=""
//           loading="lazy"
//         ></iframe>
//       </div>

//       {/* Buttons */}
//       <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
        
//         {/* Open Map */}
//         <button
//           onClick={() => {
//             window.open(
//               `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
//               "_blank"
//             );
//           }}
//           className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
//         >
//           Open Exact Location
//         </button>

//         {/* Get Directions */}
//         <button
//           onClick={() => {
//             window.open(
//               `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
//               "_blank"
//             );
//           }}
//           className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition"
//         >
//           Get Directions
//         </button>

//       </div>

//     </section>
//   );
// };

// export default Location;

// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

// const Location = () => {
//   const position = [28.4095, 77.3220]; // 📍 Tikawali

//   return (
//     <section id="location" className="w-full py-12 px-4 md:px-10">
      
//       <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
//         Our Location
//       </h2>

//       <div className="w-full h-[300px] md:h-[450px] rounded-2xl overflow-hidden shadow-lg">
        
//         <MapContainer
//           center={position}
//           zoom={16} // 🔥 thoda zoom increase for better focus
//           className="w-full h-full"
//         >
//           <TileLayer
//             url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
//           />

//           {/* ✅ Marker */}
//           <Marker position={position}>
//             <Popup>
//               <div className="text-sm">
//                 🏠 <b>Premium 1RK Studio</b> <br />
//                 📍 Village Tikawali <br />
//                 Near Royal Gym, Faridabad
//               </div>
//             </Popup>
//           </Marker>

//         </MapContainer>

//       </div>

//       {/* 🔥 Action Buttons */}
//       <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
        
//         {/* Open Map */}
//         <button
//           onClick={() => {
//             window.open(
//               "https://www.google.com/maps?q=28.4095,77.3220",
//               "_blank"
//             );
//           }}
//           className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
//         >
//           Open in Maps
//         </button>

//         {/* Get Directions */}
//         <button
//           onClick={() => {
//             window.open(
//               "https://www.google.com/maps/dir/?api=1&destination=28.4095,77.3220",
//               "_blank"
//             );
//           }}
//           className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition"
//         >
//           Get Directions
//         </button>

//       </div>

//     </section>
//   );
// };

// export default Location;

// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

// const Location = () => {
//   const position = [28.4095, 77.3220];

//   return (
//     <section id="location" className="w-full py-16 px-4 md:px-10 bg-gray-50">
      
//       {/* Heading */}
//       <div className="text-center mb-12">
//         <h2 className="text-3xl md:text-4xl font-bold">
//           📍 Our Location
//         </h2>
//         <p className="text-gray-600 mt-2">
//           Easily accessible & well-connected area
//         </p>
//       </div>

//       {/* Layout */}
//       <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        
//         {/* Map */}
//         <div className="h-[300px] md:h-[450px] rounded-2xl overflow-hidden shadow-xl">
//           <MapContainer
//             center={position}
//             zoom={16}
//             className="w-full h-full"
//           >
//             <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />

//             <Marker position={position}>
//               <Popup>
//                 🏠 Premium 1RK Studio <br />
//                 📍 Tikawali, Faridabad
//               </Popup>
//             </Marker>
//           </MapContainer>
//         </div>

//         {/* Info Card */}
//         <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col justify-between">
          
//           {/* Address */}
//           <div>
//             <h3 className="text-xl font-semibold mb-3">
//               📍 Address
//             </h3>
//             <p className="text-gray-600 leading-relaxed">
//               Village Tikawali, Near Royal Gym <br />
//               Faridabad, Haryana
//             </p>

//             {/* Highlights */}
//             <div className="mt-6 space-y-2 text-gray-700">
//               <p>✅ Near Market</p>
//               <p>✅ Easy Transport</p>
//               <p>✅ Safe & Peaceful Area</p>
//             </div>
//           </div>

//           {/* Buttons */}
//           <div className="mt-8 flex flex-col sm:flex-row gap-4">
            
//             <button
//               onClick={() =>
//                 window.open(
//                   "https://www.google.com/maps?q=28.4095,77.3220",
//                   "_blank"
//                 )
//               }
//               className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
//             >
//               Open Map
//             </button>

//             <button
//               onClick={() =>
//                 window.open(
//                   "https://www.google.com/maps/dir/?api=1&destination=28.4095,77.3220",
//                   "_blank"
//                 )
//               }
//               className="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition"
//             >
//               Get Directions
//             </button>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// };

// export default Location;

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

const Location = () => {
  const position = [28.4095, 77.3220];

  return (
    <section id="location" className="w-full py-14 px-4 md:px-10">
      
      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
        Location
      </h2>

      {/* Map */}
      <div className="w-full max-w-5xl mx-auto rounded-xl overflow-hidden shadow-md">
        
        <div className="h-[300px] md:h-[400px]">
          <MapContainer
            center={position}
            zoom={16}
            className="w-full h-full"
          >
            <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />

            <Marker position={position}>
              <Popup>
                Village Tikawali <br />
                Near Royal Gym, Faridabad
              </Popup>
            </Marker>
          </MapContainer>
        </div>

        {/* Address + Button */}
        <div className="bg-white p-5 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <p className="text-gray-700 text-sm md:text-base">
            📍 Village Tikawali, Near Royal Gym, Faridabad
          </p>

          <button
            onClick={() =>
              window.open(
                "https://www.google.com/maps?q=28.4095,77.3220",
                "_blank"
              )
            }
            className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Open Map
          </button>

        </div>

      </div>

    </section>
  );
};

export default Location;