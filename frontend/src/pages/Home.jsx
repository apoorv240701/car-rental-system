import React, { useEffect, useState } from 'react'
import API from '../api/api'
import { Link } from 'react-router-dom'

export default function Home(){
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    API.get('/cars')
      .then(res => setCars(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, []);

  const apiRoot = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace('/api','');

  if(loading) return <div className="max-w-7xl mx-auto p-8 text-center">Loading cars...</div>

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Available Cars</h1>
        <p className="text-sm text-gray-500">{cars.length} vehicles</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {cars.map(c => (
          <article key={c.id} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden flex flex-col">
            <div className="w-full h-52 bg-gray-100">
              {c.image ? (
                <img src={`${apiRoot}${c.image}`} alt={c.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  No Image
                </div>
              )}
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <div>
                <h2 className="text-xl font-semibold text-gray-800">{c.name}</h2>
                <p className="text-sm text-gray-500">{c.brand} • {c.model}</p>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="text-lg font-bold text-green-600">₹{c.price_per_day}</div>
                  <div className="text-xs text-gray-400">per day</div>
                </div>

                <div className="flex gap-2">
                  <Link to={`/cars/${c.id}`} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700">View</Link>
                  <button onClick={()=> alert('Book from details page')} className="px-4 py-2 border rounded-lg text-sm">Quick Book</button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
