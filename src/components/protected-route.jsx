/* eslint-disable react/prop-types */
import { Navigate, useLocation } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

const ProtectedRoute = ({ children, role }) => {
  const { isSignedIn, isLoaded, user } = useUser();
  const { pathname } = useLocation();

  if (isLoaded && !isSignedIn && isSignedIn !== undefined) {
    return <Navigate to="/?sign-in=true" />;
  }

  // If user is loaded and signed in, check for role
  if (isLoaded && isSignedIn && user?.unsafeMetadata?.role !== undefined) {
    // If a specific role is required for this route
    if (role && user.unsafeMetadata.role !== role) {
      // Redirect to a safe default page based on their actual role or home
      return <Navigate to="/jobs" replace />; 
    }
  }

  // Redirect to onboarding if no role is defined yet
  if (
    user !== undefined &&
    !user?.unsafeMetadata?.role &&
    pathname !== "/onboarding"
  )
    return <Navigate to="/onboarding" />;

  return children;
};

export default ProtectedRoute;
