export default function StatsStrip() {
  const stats = [
    { value: "0%", label: "BROKERAGE" },
    { value: "100%", label: "READY TO MOVE" },
    { value: "Verified", label: "OWNER LISTED" },
  ];

  return (
    <section className="bg-gray-100 border-t border-gray-200">
      <div className="max-w-9xl mx-auto px-4 py-4">
        <div className="grid grid-cols-2 md:grid-cols-3 text-center items-center">
          
          {stats.map((item, index) => (
           <div
              key={index}
                 className={`relative py-4 ${
                      index === 2 ? "col-span-2 md:col-span-1 text-center" : ""
                     }`}
                >
              
              <h2 className="text-blue-700 text-xl md:text-2xl font-bold">
                {item.value}
              </h2>

              <p className="text-gray-500 text-xs md:text-sm tracking-widest mt-1 font-semibold">
                {item.label}
              </p>

              {index !== stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-10 w-px bg-gray-300"></div>
              )}

            </div>
          ))}
          
        </div>
      </div>
    </section>
  );
}