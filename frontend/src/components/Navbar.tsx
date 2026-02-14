import { Link, useNavigate } from "react-router-dom";
import { getUserFromToken } from "../utils/auth";

function Navbar() {
  const navigate = useNavigate();
  const user = getUserFromToken();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) return null; // 👈 hide navbar if not logged in

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <div className="space-x-4">

        {/* ADMIN sees everything */}
        {/* {user.role === "ADMIN" && (
          <>
            <Link to="/restaurants">Restaurants</Link>
            <Link to="/restaurants/create">Create Restaurant</Link>
            <Link to="/order">Orders</Link>
            <Link to="/payment">Payment</Link>
          </>
        )} */}

        {(user.role === "ADMIN" || user.role === "MANAGER" || user.role === "MEMBER") && (
        <Link to="/restaurants">Restaurants</Link>
        )}

        {(user.role === "ADMIN") && (
          <Link to="/restaurants/create">Create Restaurant</Link>
        )}

        {(user.role === "ADMIN" || user.role === "MANAGER" || user.role === "MEMBER") && (
          <Link to="/order">Orders</Link>
        )}

        {(user.role === "ADMIN" || user.role === "MANAGER" || user.role === "MEMBER") && (
          <Link to="/payment">Payment</Link>
        )}



      </div>

      <div className="space-x-4">
        <span>{user.role}</span>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
