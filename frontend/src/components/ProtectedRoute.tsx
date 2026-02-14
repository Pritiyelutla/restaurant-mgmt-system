import { Navigate } from "react-router-dom";
import { getUserFromToken } from "../utils/auth";

interface Props{
    children: React.ReactNode;
    allowRoles?: string[];
}

function ProtectedRoute({children, allowRoles} : Props){
    const user = getUserFromToken();

    if(!user){
        return <Navigate to="/" replace />;
    }

    if(allowRoles && !allowRoles.includes(user.role))
    {
        return <Navigate to="/restaurants" replace />
    }
    
    return <>{children}</>;
}

export default ProtectedRoute;