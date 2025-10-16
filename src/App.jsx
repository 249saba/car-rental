import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import NavBar from "./components/NavBar";
import SignUp from "./pages/Auth/SignUp";
import SignIn from "./pages/Auth/SignIn";
import Home from "./pages/Rental/Home/Home";
import VehicleSelector from "./pages/Rental/Home/VehicleSelector";
import BookingSummaryWithPayment from "./pages/Rental/Home/BookingSummaryWithPayment";
import CarDetail from "./pages/Rental/Home/CarDetail";
import BookNow from "./pages/Rental/Home/BookNow";
import Footer from "./components/Footer";
import BookingConfirmation from "./pages/Rental/Home/BookingConfirmation";
import ContactUs from "./pages/ContactUs";
import AboutUs from "./pages/AboutUs";
import BookingModule from "./pages/Rental/MyBookings/Booking";
import BookingDetails from "./pages/Rental/MyBookings/BookingDetails";
import { ProtectedRentalRoute, ProtectedCustomerRoute } from "./ProtectedRoute";
import UserProfileForm from "./components/UserProfile";
import CustomerHome from "./pages/Customer/Home/CustomerHome";
import CarSelector from "./pages/Customer/Home/CarSelector";
import CustomerCarDetail from "./pages/Customer/Home/CustomerCarDetail";
import AddEdit from "./components/AddEdit";
import FinanceSection from "./pages/FinanceSection";
import "./App.css";
import ReviewViewAll from "./components/ReviewViewAll";
import ScrollToTop from "./components/ScrollToTop";
function AppContent() {
  const location = useLocation();
  const hideLayout =
    location.pathname == "/signin" ||
    location.pathname == "/signup" ||
    location.pathname == "/SignIn" ||
    location.pathname == "/SignUp";

  return (
    <>
      {!hideLayout && <NavBar />}
      <Routes>
      
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />

        {/* Rental User Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedCustomerRoute>
              <Home />
            </ProtectedCustomerRoute>
          }
        />
        <Route
          path="/viewAll"
          element={
            <ProtectedCustomerRoute>
              <VehicleSelector />
            </ProtectedCustomerRoute>
          }
        />
        <Route
          path="/carDetail"
          element={
            <ProtectedCustomerRoute>
              <CarDetail />
            </ProtectedCustomerRoute>
          }
          
        />
           <Route
          path="/Review"
          element={
            <ProtectedCustomerRoute>
              <ReviewViewAll />
            </ProtectedCustomerRoute>
          }
        />
        <Route path="/bookNow" element={<BookNow />} />
        <Route path="/BookingSummary" element={<BookingSummaryWithPayment />} />
        <Route path="/BookingDetails/:status" element={<BookingDetails />} />
        <Route path="/ConfirmBooking" element={<BookingConfirmation />} />
      
           <Route path="/Booking/:status" element={<BookingModule />} />
            
        <Route path="/UserProfile" element={<UserProfileForm />} />
        <Route path="/Finance" element={<FinanceSection />} />
        {/* Customer User Protected Routes */}
        <Route
          path="/Host"
          element={
            <ProtectedRentalRoute>
              <CustomerHome />
            </ProtectedRentalRoute>
          }
        />
        <Route
          path="/ViewAllCars"
          element={
            <ProtectedRentalRoute>
              <CarSelector />
            </ProtectedRentalRoute>
          }
        />
          
        <Route
          path="/CustomerCarDetail"
          element={
            <ProtectedRentalRoute>
              <CustomerCarDetail />
            </ProtectedRentalRoute>
          }
        />
        <Route
          path="/CustomerCarDetail/:status"
          element={
            <ProtectedRentalRoute>
              <AddEdit />
            </ProtectedRentalRoute>
          }
        />

        {/* Public Routes */}
        <Route path="/ContactUs" element={<ContactUs />} />
        <Route path="/AboutUs" element={<AboutUs />} />
      </Routes>
      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop/>
      <AppContent />
    </Router>
  );
}

export default App;
