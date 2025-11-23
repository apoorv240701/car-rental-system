import React, { useState, useEffect } from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function AdminPanel(){
  const [name,setName] = useState('');
  const [brand,setBrand] = useState('');
  const [model,setModel] = useState('');
  const [year,setYear] = useState('');
  const [seats,setSeats] = useState('');
  const [price,setPrice] = useState('');
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || "{}");
    if(user.isAdmin !== 1){
      alert('Admin access required');
      navigate('/');
    }
  },[])

  const submit = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData();
      form.append("name", name);
      form.append("brand", brand);
      form.append("model", model);
      form.append("year", year);
      form.append("seats", seats);
      form.append("price_per_day", price);
      if (image) form.append("image", image);

      await API.post("/cars", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Car added!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to add car");
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <h2 className="text-2xl font-semibold mb-4">Admin — Add Car</h2>
      <form onSubmit={submit} className="bg-white p-6 rounded shadow space-y-3">
        <input className="w-full border p-2" value={name} onChange={e=>setName(e.target.value)} placeholder="Car name" required />
        <input className="w-full border p-2" value={brand} onChange={e=>setBrand(e.target.value)} placeholder="Brand" />
        <input className="w-full border p-2" value={model} onChange={e=>setModel(e.target.value)} placeholder="Model" />
        <div className="grid grid-cols-2 gap-2">
          <input className="border p-2" value={year} onChange={e=>setYear(e.target.value)} placeholder="Year" type="number" />
          <input className="border p-2" value={seats} onChange={e=>setSeats(e.target.value)} placeholder="Seats" type="number" />
        </div>
        <input className="w-full border p-2" value={price} onChange={e=>setPrice(e.target.value)} placeholder="Price per day" type="number" />
        <input type="file" accept="image/*" onChange={e=>setImage(e.target.files[0])} />
        <button className="px-4 py-2 bg-indigo-600 text-white rounded">Add Car</button>
      </form>
    </div>
  );
}
