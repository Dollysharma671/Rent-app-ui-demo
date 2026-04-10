import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Location from "./Pages/Location";
import PropertyDetails from "./Pages/PropertyDetails";
import PropertyPage from "./Pages/PropertyPage"; 
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/location" element={<Location />} />
      <Route path="/property" element={<PropertyDetails />} />

      {/* ✅ Dynamic Route */}
      <Route path="/property/:id" element={<PropertyPage />} />
    </Routes>
  );
}

export default App;