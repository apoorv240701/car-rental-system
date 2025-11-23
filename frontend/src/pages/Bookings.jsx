import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function Bookings(){
  const [bookings, setBookings] = useState([]);
  useEffect(()=>{
    API.get('/bookings/me').then(res=>setBookings(res.data)).catch(err=>console.error(err));
  },[]);

  const apiRoot = (import.meta.env.VITE_API_URL||'http://localhost:5000/api').replace('/api','');

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-semibold mb-6">My Bookings</h2>

      {bookings.length === 0 ? (
        <div className="bg-white p-6 rounded shadow text-center">No bookings yet</div>
      ) : (
        <div className="space-y-4">
          {bookings.map(b => (
            <div key={b.id} className="bg-white rounded-lg shadow p-4 flex items-center gap-4">
              {b.car_image ? <img src={`${apiRoot}${b.car_image}`} alt={b.car_name} className="w-36 h-24 object-cover rounded" /> : <div className="w-36 h-24 bg-gray-100 rounded" />}
              <div className="flex-1">
                <div className="font-semibold">{b.car_name}</div>
                <div className="text-sm text-gray-500">{b.startDate} → {b.endDate}</div>
                <div className="text-sm text-green-600 mt-2">₹{b.total_price}</div>
              </div>
              <div className="text-sm text-gray-400">{b.status}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
