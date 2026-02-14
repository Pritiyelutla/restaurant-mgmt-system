import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

interface Restaurant {
  id: number;
  name: string;
  country: string;
}

function Restaurants() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await api.get("/restaurants");
      setRestaurants(response.data);
    } catch (error) {
      console.error("Failed to fetch restaurants", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8">Loading restaurants...</div>;
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Restaurants</h1>

        <button
          onClick={() => navigate("/restaurants/create")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Create Restaurant
        </button>
      </div>

      {/* Empty state */}
      {restaurants.length === 0 ? (
        <p className="text-gray-500">No restaurants available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {restaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              className="bg-white shadow-md rounded-xl p-6 border hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold mb-2">
                {restaurant.name}
              </h2>

              <p className="text-gray-600 mb-2">
                Country: {restaurant.country}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Restaurants;
