import React, { useState } from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const navigate = useNavigate();

  const submit = async (e) =>{
    e.preventDefault();
    try{
      const res = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/');
    }catch(err){
      console.error(err);
      alert(err.response?.data?.message || 'Login failed');
    }
  }

  return (
    <div className="max-w-md mx-auto py-12 px-4">
      <form onSubmit={submit} className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">Sign in</h2>
        <label className="text-sm">Email</label>
        <input className="w-full border p-2 rounded mt-1 mb-3" value={email} onChange={e=>setEmail(e.target.value)} required />
        <label className="text-sm">Password</label>
        <input type="password" className="w-full border p-2 rounded mt-1 mb-4" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button className="w-full py-2 bg-indigo-600 text-white rounded">Login</button>
      </form>
    </div>
  );
}
