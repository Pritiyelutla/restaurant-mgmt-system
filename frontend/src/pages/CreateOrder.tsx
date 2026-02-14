import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

interface MenuItem {
  itemName: string;
  price: number;
  quantity?: number;
}

interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  menu: MenuItem[];
}

function CreateOrder() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [selectedRestaurant, setSelectedRestaurant] =
    useState<Restaurant | null>(null);
  const [orderId, setOrderId] = useState<number | null>(null);

  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const res = await api.get("/restaurants");
      setRestaurants(res.data);
    } catch {
      alert("Failed to fetch restaurants");
    }
  };

  const handleRestaurantSelect = (id: number) => {
    const restaurant = restaurants.find((r) => r.id === id) || null;

    if (restaurant) {
      const updatedMenu = restaurant.menu.map((item) => ({
        ...item,
        quantity: 0,
      }));

      setSelectedRestaurant({ ...restaurant, menu: updatedMenu });
    } else {
      setSelectedRestaurant(null);
    }
  };

  const handleQuantityChange = (index: number, quantity: number) => {
    if (!selectedRestaurant) return;

    const updatedMenu = [...selectedRestaurant.menu];
    updatedMenu[index].quantity = quantity;

    setSelectedRestaurant({
      ...selectedRestaurant,
      menu: updatedMenu,
    });
  };

  const handleCreateOrder = async () => {
    if (!selectedRestaurant) return;

    const itemsToOrder = selectedRestaurant.menu.filter(
      (item) => item.quantity && item.quantity > 0
    );

    if (itemsToOrder.length === 0) {
      alert("Select at least one item");
      return;
    }

    const payload = {
      restaurantId: selectedRestaurant.id,
      items: itemsToOrder.map((item) => ({
        itemName: item.itemName,
        quantity: item.quantity,
        price: item.price,
      })),
    };

    try {
      const res = await api.post("/orders", payload);
      setOrderId(res.data.id);
      alert("Items added successfully");
    } catch (err: any) {
      console.log(err.response?.data);
      alert("Failed to create order");
    }
  };

  const handleCheckout = async () => {
    if (!orderId) {
      alert("Create order first");
      return;
    }

    if (role === "MEMBER") {
    navigate("/payment", {
      state: {
        orderId,
        totalAmount: selectedRestaurant?.menu.reduce(
          (sum, item) => sum + (item.quantity || 0) * item.price,
          0
        ),
      },
    });
    return;
  }

    try {
      const res = await api.post(`/orders/${orderId}/checkout`,{});

      navigate("/payment", {
        state: {
          orderId,
          totalAmount: res.data.totalAmount,
        },
      });
    } catch (err: any) {
      console.log(err.response?.data);
      alert("Checkout failed");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Create Order</h2>

      <select
        className="border p-2 rounded w-full mb-4"
        onChange={(e) => handleRestaurantSelect(Number(e.target.value))}
      >
        <option value="">-- Select Restaurant --</option>
        {restaurants.map((r) => (
          <option key={r.id} value={r.id}>
            {r.name} ({r.cuisine})
          </option>
        ))}
      </select>

      {selectedRestaurant && (
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Menu</h3>

          {selectedRestaurant.menu.map((item, index) => (
            <div key={index} className="flex items-center gap-4 mb-2">
              <span className="flex-1">
                {item.itemName} - ₹{item.price}
              </span>

              <input
                type="number"
                min="0"
                className="w-20 border p-1 rounded"
                value={item.quantity}
                onChange={(e) =>
                  handleQuantityChange(index, Number(e.target.value))
                }
              />
            </div>
          ))}

          <button
            onClick={handleCreateOrder}
            className="mt-3 bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add Items
          </button>

          {(role === "ADMIN" || role === "MANAGER" || role === "MEMBER") && (
            <button
              onClick={handleCheckout}
              className="mt-3 ml-3 bg-green-600 text-white px-4 py-2 rounded"
            >
              Checkout & Pay
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default CreateOrder;
