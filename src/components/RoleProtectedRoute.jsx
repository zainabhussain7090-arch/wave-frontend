import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

function RoleProtectedRoute({ children, allowedRoles }) {

    const isAuthenticated = useSelector(
        (state) => state.auth.isAuthenticated
    );

    const role = useSelector(
        (state) => state.auth.user?.role
    );

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (!allowedRoles.includes(role)) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}

export default RoleProtectedRoute;