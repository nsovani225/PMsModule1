"use client";

import { useEffect, useState } from "react"; 

export default function Home() {
  const [inventory, setInventory] = useState<any[]>([]);
  
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    quantity: 0,
    status: "Available"
  });

  const fetchInventory = () => {
    fetch("http://localhost:5000/inventory")
      .then((res) => res.json())
      .then((data) => setInventory(data))
      .catch((err) => console.error("Error fetching:", err));
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); 
    
    try {
      const res = await fetch("http://localhost:5000/inventory", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        fetchInventory();
        setFormData({ name: "", category: "", quantity: 0, status: "Available" });
      }
    } catch (error) {
      console.error("Error posting data:", error);
    }
  };

  return (
    <main style={{ padding: "20px" }}>
      <h1>Open Project Inventory</h1>

      <div style={{ marginBottom: "30px", padding: "15px", border: "1px solid #ccc" }}>
        <h2>Add New Item</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <input 
            type="text" 
            placeholder="Name" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required 
          />
          <input 
            type="text" 
            placeholder="Category" 
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
            required 
          />
          <input 
            type="number" 
            placeholder="Quantity" 
            value={formData.quantity}
            onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value)})}
            required 
          />
          <select 
            value={formData.status} 
            onChange={(e) => setFormData({...formData, status: e.target.value})}
          >
            <option value="Available">Available</option>
            <option value="Unavailable">Unavailable</option>
          </select>
          <button type="submit">Add Item</button>
        </form>
      </div>

      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((item: any, index: number) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.category}</td>
              <td>{item.quantity}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}