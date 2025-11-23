import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/api';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

export default function CarDetails(){
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [bookedRanges, setBookedRanges] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(()=>{
    async function load(){
      try{
        const [carRes, bookRes] = await Promise.all([
          API.get(`/cars/${id}`),
          API.get(`/cars/${id}/bookings`)
        ]);
        setCar(carRes.data);
        setBookedRanges(bookRes.data || []);
      }catch(err){
        console.error(err);
      }finally{
        setLoading(false);
      }
    }
    load();
  },[id]);

  const book = async () => {
    try{
      const res = await API.post('/bookings', { car_id: id, startDate, endDate });
      alert('Booked! Total: ₹' + res.data.total_price);
      navigate('/bookings');
    }catch(err){
      console.error(err);
      alert(err.response?.data?.message || 'Booking failed');
    }
  };

  if(loading) return <div className="p-8 text-center">Loading...</div>
  if(!car) return <div className="p-8 text-center">Car not found.</div>

  const apiRoot = (import.meta.env.VITE_API_URL||'http://localhost:5000/api').replace('/api','');

  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      for (const r of bookedRanges) {
        const start = new Date(r.startDate);
        const end = new Date(r.endDate);
        if (date >= start && date <= end) return "bg-red-200 text-red-800";
      }
    }
    return null;
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <div className="bg-white rounded-2xl shadow p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          {car.image ? (
            <img src={`${apiRoot}${car.image}`} alt={car.name} className="w-full h-72 object-cover rounded-md" />
          ) : (
            <div className="w-full h-72 bg-gray-100 flex items-center justify-center text-gray-400">No image</div>
          )}

          <div className="mt-4">
            <h2 className="text-2xl font-semibold">{car.name}</h2>
            <p className="text-sm text-gray-500">{car.brand} • {car.model} • {car.year}</p>
          </div>
        </div>

        <div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="text-xl font-bold text-green-600">₹{car.price_per_day} / day</div>
            <div className="mt-3">
              <label className="block text-sm">Start</label>
              <input type="date" value={startDate} onChange={e=>setStartDate(e.target.value)} className="w-full border p-2 rounded mt-1"/>
              <label className="block text-sm mt-3">End</label>
              <input type="date" value={endDate} onChange={e=>setEndDate(e.target.value)} className="w-full border p-2 rounded mt-1"/>
              <button onClick={book} className="mt-4 w-full px-4 py-2 bg-indigo-600 text-white rounded-lg">Confirm Booking</button>
            </div>
          </div>

          <div className="mt-6 bg-white p-4 rounded-lg border">
            <h3 className="font-semibold mb-3">Booked Dates</h3>
            <Calendar tileClassName={tileClassName} />
          </div>
        </div>
      </div>
    </div>
  );
}
