import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <div className="w-full bg-white shadow-sm fixed top-0 z-[9999]">
        <div className="flex items-center justify-between px-4 md:px-8 py-4">
          
          <a href="/">
            <h1 className="text-lg md:text-xl font-bold">
              Rent<span className="text-blue-600">1RK</span>.in
            </h1>
          </a>

          {/* Desktop */}
          <div className="hidden md:flex gap-8 text-gray-600 font-medium">
            <a href="#amenities">Amenities</a>
            <a href="#property">Property Details</a>
            <a href="#location">Location</a>
          </div>

          <div className="hidden md:block">
            <a href="whatsapp://send?phone=919891584201&text=Hi%20I%20am%20interested">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-full">
                Contact Owner
              </button>
            </a>
          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-[9999]"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Side Menu */}
      <div
        className={`fixed top-0 right-0 h-[40%] w-[65%] rounded-2xl max-w-sm bg-white z-[9999] shadow-lg transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full "
        }`}
      >
        {/* Close */}
        <div className="flex justify-end p-4">
          <button
            className="text-2xl"
            onClick={() => setMenuOpen(false)}
          >
            ✖
          </button>
        </div>

        {/* Links */}
        <div className="flex flex-col px-6 space-y-6 text-gray-700 font-medium">
          
          <a href="#amenities" onClick={() => setMenuOpen(false)}>
            Amenities
          </a>

          <a href="#property" onClick={() => setMenuOpen(false)}>
            Property Details
          </a>

          <a href="#location" onClick={() => setMenuOpen(false)}>
            Location
          </a>

          <a
            href="whatsapp://send?phone=91999732900&text=Hi%20I%20am%20interested"
            onClick={() => setMenuOpen(false)}
          >
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg mt-4">
              Contact Owner
            </button>
          </a>

        </div>
      </div>
    </>
  );
};

export default Navbar;