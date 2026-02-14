import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('Admin'); // Default role
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: 'clinivaAdmin',
    password: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Logging in as:', role, formData);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 font-sans">
       <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row w-full max-w-5xl min-h-[600px]">
          
          {/* Left Side - Form */}
          <div className="w-full lg:w-1/2 p-8 sm:p-14 flex flex-col justify-center">
             <div className="max-w-md mx-auto w-full">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Sign in</h2>
                <p className="text-gray-500 mb-8">Enter your credentials to log in</p>

                {/* Role Selection */}
                <div className="flex flex-wrap gap-3 mb-8">
                   <button
                      type="button"
                      onClick={() => setRole('Admin')}
                      className={`flex-1 py-2.5 px-4 rounded-full text-sm font-bold transition-all transform hover:scale-105 ${
                         role === 'Admin' ? 'bg-green-600 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                   >
                      Admin
                   </button>
                   <button
                      type="button"
                      onClick={() => setRole('Doctor')}
                      className={`flex-1 py-2.5 px-4 rounded-full text-sm font-bold transition-all transform hover:scale-105 ${
                         role === 'Doctor' ? 'bg-orange-500 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                   >
                      Doctor
                   </button>
                   <button
                      type="button"
                      onClick={() => setRole('Patient')}
                      className={`flex-1 py-2.5 px-4 rounded-full text-sm font-bold transition-all transform hover:scale-105 ${
                         role === 'Patient' ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                   >
                      Patient
                   </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                   <div className="space-y-1">
                      <label className="text-sm font-semibold text-gray-600">Username*</label>
                      <input
                         type="text"
                         value={formData.username}
                         onChange={(e) => setFormData({...formData, username: e.target.value})}
                         className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-gray-800 placeholder-gray-400"
                         placeholder="Username"
                      />
                   </div>

                   <div className="space-y-1">
                      <label className="text-sm font-semibold text-gray-600">Password*</label>
                      <div className="relative">
                         <input
                            type={showPassword ? 'text' : 'password'}
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-gray-800 placeholder-gray-400"
                            placeholder="........"
                         />
                         <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                         >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                         </button>
                      </div>
                   </div>

                   <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center">
                         <input
                            id="remember"
                            type="checkbox"
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                         />
                         <label htmlFor="remember" className="ml-2 block text-sm text-gray-500 cursor-pointer select-none">
                            Remember me
                         </label>
                      </div>
                      <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-500 hover:underline">
                         Forgot Password?
                      </a>
                   </div>

                   <button
                      type="submit"
                      className="w-full py-3.5 px-4 bg-[#6D5D55] hover:bg-[#5a4d46] text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 mt-4"
                   >
                      Login
                   </button>
                </form>

                <p className="mt-8 text-center text-sm text-gray-500">
                   Don't have an account? <Link to="/register" className="text-blue-600 font-bold hover:underline transition-colors">Sign up</Link>
                </p>
             </div>
          </div>

          {/* Right Side - Illustration */}
          <div className="hidden lg:block w-1/2 bg-[#FDF6E3] relative overflow-hidden">
             {/* Background Decoration */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
             <div className="absolute top-0 -left-4 w-72 h-72 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

             <div className="h-full flex flex-col items-center justify-center p-12 relative z-10">
                <img 
                    src="https://img.freepik.com/free-vector/sailing-boat-concept-illustration_114360-2646.jpg?w=740"
                    alt="Sailing Illustration" 
                    className="w-full max-w-md mix-blend-multiply object-contain mb-8 hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.display = 'none';
                        e.target.parentNode.innerHTML += '<div class="text-6xl text-[#8B4513] opacity-20">⛵</div><p class="text-[#8B4513] mt-4 font-bold opacity-40">Sailing Illustration</p>';
                    }}
                />
             </div>
          </div>

       </div>
    </div>
  );
};

export default Login;
