import { Navigate } from "react-router-dom";

// Get role from localStorage
const getRole = () => {
  return localStorage.getItem("role"); // "host" or "customer"
};

// Rental protected route
export const ProtectedRentalRoute = ({ children }) => {
  const role = getRole();

  if (role === "host") {
    return children;
  } else {
    return <Navigate to="/signin" replace />;
  }
};

// Customer protected route
export const ProtectedCustomerRoute = ({ children }) => {
  const role = getRole();

  if (role === "customer") {
    return children;
  } else {
    return <Navigate to="/signin" replace />;
  }
};
