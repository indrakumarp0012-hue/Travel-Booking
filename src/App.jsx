import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import Services from "./pages/Services";
import Flights from "./pages/Flights";
import Hotels from "./pages/Hotels";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/destinations"
          element={<Destinations />}
        />

        <Route
          path="/destination/:id"
          element={<DestinationDetails />}
        />

        <Route
          path="/services"
          element={<Services />}
        >
          <Route
            path="flights"
            element={<Flights />}
          />

          <Route
            path="hotels"
            element={<Hotels />}
          />
        </Route>

        <Route
          path="/booking"
          element={<Booking />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;