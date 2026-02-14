import React, { useState } from 'react'
import PageWrapper from '../components/PageWrapper';
import api from "../api/axios"
import { useNavigate } from 'react-router-dom';
import { createRestaurant } from '../api/restaurant.api';


interface MenuItem {
    itemName: string;
    price: number;
}

function CreateRestaurant() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [cuisine, setCuisine] = useState("");
    const [country, setCountry] = useState("INDIA");
    const [menu, setMenu] = useState<MenuItem[]>([{itemName: "", price: 0}]);
    const [loading, setLoading] = useState(false);

    const handleMenuChange = (index: number, field: string, value: string | number) => {
        const newMenu = [...menu];
        if(field === "itemName") 
            newMenu[index].itemName = value as string;
        if(field === "price")
            newMenu[index].price = Number(value);
        setMenu(newMenu);
    }

    const addMenuItem = () => {
        setMenu([...menu,{itemName: "", price: 0}]);
    }
    const handleSubmit = async(e: any) =>{
        e.preventDefault();

        if(!name || !cuisine || !country || menu.some(item => !item.itemName || item.price <= 0)){
            alert("All fields are required and menu must have at least one item");
            return;
        }
        setLoading(true);

        try{
            await api.post("/restaurants", {name, cuisine, country, menu});
            alert("Restaurant added");
            navigate("/restaurants");
        } catch(error){
            console.log(error);
            alert("Failed to create restaurant");
        }finally{
            setLoading(false);
        }
    };

  return (
    <div className="p-8 max-w-3xl mx-auto bg-white rounded-xl shadow-md">
        <h1 className="text-2xl font-bold mb-6">Create Restaurant</h1>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block mb-1 font-semibold">Restaurant Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full border px-3 py-2 rounded-lg"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-1 font-semibold">Cuisine</label>
                    <input
                        type="text"
                        value={cuisine}
                        onChange={(e) => setCuisine(e.target.value)}
                        className="w-full border px-3 py-2 rounded-lg"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-1 font-semibold">Country</label>
                    <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full border px-3 py-2 rounded-lg"
                        required
                    />
                </div>

                <div className="mt-4">
                <h2 className="text-lg font-semibold mb-2">Menu</h2>
                {menu.map((item, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                    <input
                        type="text"
                        placeholder="Item Name"
                        value={item.itemName}
                        onChange={(e) => handleMenuChange(index, "itemName", e.target.value)}
                        className="flex-1 border px-3 py-2 rounded-lg"
                        required
                    />
                    <input
                        type="number"
                        placeholder="Price"
                        value={item.price}
                        onChange={(e) => handleMenuChange(index, "price", e.target.value)}
                        className="w-32 border px-3 py-2 rounded-lg"
                        required
                    />
                </div>
                ))}
                <button
                    type="button"
                    onClick={addMenuItem}
                    className="text-blue-600 font-semibold mt-1"
                >
                    + Add Menu Item
                </button>
            </div>
            
            <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 w-full mt-4"
            >
                {loading ? "Creating..." : "Create Restaurant"}
            </button>
        </form>
    </div>
  );
};

export default CreateRestaurant