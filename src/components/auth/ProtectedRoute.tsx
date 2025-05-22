import { RootState } from "@/lib/store";
import { checkAuthStatus } from "@/lib/store/slices/authSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";
import { toast } from "sonner";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

const ProtectedRoute = ({
  children,
  allowedRoles = [],
}: ProtectedRouteProps) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { isAuthenticated, user, loading } = useSelector(
    (state: RootState) => state.auth
  );

  // Verify authentication status on mount
  useEffect(() => {
    dispatch(checkAuthStatus());
  }, [dispatch]);

  // Log authentication status for debugging
  useEffect(() => {
    console.log("Auth Status in ProtectedRoute:", {
      isAuthenticated,
      user,
      loading,
      path: location.pathname,
    });
  }, [isAuthenticated, user, loading, location.pathname]);

  // If loading, show a loading state
  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="h-16 w-16 animate-spin rounded-full border-b-4 border-primary"></div>
      </div>
    );
  }

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    toast.error("Please sign in to access this page");
    // Use Navigate with state to remember where the user was trying to go
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  // If allowed roles specified but user doesn't have a matching role
  if (allowedRoles.length > 0 && user && !allowedRoles.includes(user.role)) {
    toast.error("You do not have permission to access this page");
    return <Navigate to="/unauthorized" replace />;
  }

  // If authenticated and authorized, render the protected component
  return <>{children}</>;
};

export default ProtectedRoute;
