import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import { useEffect } from "react";

function ProtectedRoute({ children }) {
    const navigate = useNavigate();
    const {loading,isAuthenticated} = useAuth(); 
    useEffect(() => {
        if (!loading && !isAuthenticated) {
            navigate("/login");
        }
    },[loading,isAuthenticated,navigate]);

    if (loading) return null;
    return isAuthenticated ? children : null;
}

export default ProtectedRoute;