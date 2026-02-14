import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../api/axios";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const { orderId, totalAmount } = location.state || {};
  const role = localStorage.getItem("role");

  const [paymentMethod, setPaymentMethod] = useState("CARD");
  const [maskedValue, setMaskedValue] = useState("");

  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");
      setOrders(res.data);
    } catch (err: any) {
      console.log(err.response?.data);
    }
  };

  if (!orderId) {
    return <p className="p-6">Invalid payment request</p>;
  }

  const handlePay = async () => {
    if (maskedValue != "") {
      alert("Payment successful");
      navigate("/order");
    } else {
      alert("Payment failed");
    }
  };

  const handleCancel = async () => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    try {
      await api.post(`/orders/${orderId}/cancel`);
      alert("Order cancelled successfully");
      fetchOrders(); // refresh list
      navigate("/order");
    } catch (err: any) {
      console.log(err.response?.data);
      alert("Cancel failed");
    }
  };

  const handleUpdatePaymentMethod = async () => {
    if (!maskedValue) {
      alert("Please enter masked value");
      return;
    }

    try {
      await api.put("/payment", {
        type: paymentMethod,
        maskedValue,
      });

      alert("Payment method updated successfully");
      setMaskedValue("");
    } catch (err: any) {
      console.log(err.response?.data);
      alert("Failed to update payment method");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Payment</h2>

      <p className="mb-2">Order ID: {orderId}</p>
      <p className="mb-4 font-semibold text-lg">
        Total Amount: ₹{totalAmount}
      </p>

      {/* Payment Type */}
      {(role === "ADMIN" || role === "MANAGER") && (
      <select
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
        disabled = {role != "ADMIN"}
        className={`border p-2 rounded w-full mb-3 ${
    role !== "ADMIN"
      ? "bg-gray-200 cursor-not-allowed"
      : ""
  }`}
      >
        <option value="CARD">Card</option>
        <option value="UPI">UPI</option>
        <option value="WALLET">Wallet</option>
      </select>
      )}

      {/* Masked Value Input */}
      {(role === "ADMIN" || role === "MANAGER") && (
      <input
        type="text"
        placeholder="Enter masked value (e.g. ****1234)"
        value={maskedValue}
        onChange={(e) => setMaskedValue(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />
      )}

      {/* Pay Button */}
      {(role === "ADMIN" || role === "MANAGER") && (
      <button
        onClick={handlePay}
        className="bg-green-600 text-white px-4 py-2 rounded w-full mb-3"
      >
        Pay Now
      </button>
      )}

      {/* Cancel Button */}
      {(role === "ADMIN" || role === "MANAGER") && (
        <button
          onClick={handleCancel}
          className="bg-red-600 text-white px-4 py-2 rounded w-full mb-3"
        >
          Cancel Order
        </button>
      )}

      {/* Update Payment Method - ADMIN only */}
      {role === "ADMIN" && (
        <button
          onClick={handleUpdatePaymentMethod}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full mb-6"
        >
          Update Payment Method
        </button>
      )}

      {/*ORDERS LIST*/}

      {(role === "ADMIN" || role === "MANAGER") && (
      <>
      <hr className="my-6" />
      <h3 className="text-xl font-bold mb-4">All Orders</h3>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map((order: any) => (
          <div
            key={order.id}
            className="border p-3 rounded mb-3 bg-gray-50"
          >
            <p><strong>Order ID:</strong> {order.id}</p>
            <p><strong>Status:</strong> {order.status}</p>
            <p><strong>Total:</strong> ₹{order.totalAmount}</p>
          </div>
        ))
      )}
      </>
    )}
    </div>
  );
}

export default Payment;
