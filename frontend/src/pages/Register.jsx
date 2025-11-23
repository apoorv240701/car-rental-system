import React, { useState } from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const navigate = useNavigate();

  const submit = async (e) =>{
    e.preventDefault();
    try{
      await API.post('/auth/register', { name, email, password });
      alert('Registered — please login');
      navigate('/login');
    }catch(err){
      console.error(err);
      alert(err.response?.data?.message || 'Registration failed');
    }
  }

  return (
    <div className="max-w-md mx-auto py-12 px-4">
      <form onSubmit={submit} className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">Create account</h2>
        <label className="text-sm">Name</label>
        <input className="w-full border p-2 rounded mt-1 mb-3" value={name} onChange={e=>setName(e.target.value)} required />
        <label className="text-sm">Email</label>
        <input className="w-full border p-2 rounded mt-1 mb-3" value={email} onChange={e=>setEmail(e.target.value)} required />
        <label className="text-sm">Password</label>
        <input type="password" className="w-full border p-2 rounded mt-1 mb-4" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button className="w-full py-2 bg-green-600 text-white rounded">Register</button>
      </form>
    </div>
  );
}
