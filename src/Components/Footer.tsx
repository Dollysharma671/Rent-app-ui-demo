const Footer = () => {
  return (
    <footer className="bg-gray-100 py-10 px-4 ">
      <div className="max-w-4xl mx-auto text-center">

        {/* Logo */}
        <h2 className="text-2xl font-semibold text-blue-600">
          Rent<span className="text-black">1RK</span>.in
        </h2>

        {/* Tagline */}
        <p className="mt-3 text-gray-600 text-sm sm:text-base">
          Premium Studio Living | Direct from Owner
        </p>

        {/* Links */}
        <div className="flex justify-center gap-6 mt-5 text-gray-500 text-sm sm:text-base">
          <a href="#" className="hover:text-blue-600 transition">Terms</a>
          <a href="#" className="hover:text-blue-600 transition">Privacy</a>
          <a href="#" className="hover:text-blue-600 transition">Contact</a>
        </div>

        {/* Copyright */}
        <p className="mt-6 text-gray-400 text-xs sm:text-sm">
          © 2024 Rent1RK.in. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;