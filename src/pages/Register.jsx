import React, { useState } from 'react';
import { Eye, EyeOff, User, Stethoscope, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState('doctor'); // default role

  return (
    <div className="min-h-screen flex bg-white font-sans">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 p-8 sm:p-12 lg:p-24 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto space-y-8">
          
          {/* Header */}
          <div className="text-center sm:text-left">
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
              Create an account
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Join eFacturaX to manage your clinic efficiently
            </p>
          </div>

          {/* Role Selection */}
          <div className="flex gap-4 justify-center sm:justify-start">
             <button 
                onClick={() => setSelectedRole('admin')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 shadow-sm ${
                   selectedRole === 'admin' 
                   ? 'bg-green-600 text-white shadow-green-200' 
                   : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
             >
                <User size={18} />
                Admin
             </button>
             <button 
                onClick={() => setSelectedRole('doctor')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 shadow-sm ${
                   selectedRole === 'doctor' 
                   ? 'bg-orange-500 text-white shadow-orange-200' 
                   : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
             >
                <Stethoscope size={18} />
                Doctor
             </button>
             <button 
                onClick={() => setSelectedRole('patient')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 shadow-sm ${
                   selectedRole === 'patient' 
                   ? 'bg-blue-600 text-white shadow-blue-200' 
                   : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
             >
                <Users size={18} />
                Patient
             </button>
          </div>

          {/* Form */}
          <form className="mt-8 space-y-6">
            <div className="space-y-5">
               
               <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                     Full Name <span className="text-red-500">*</span>
                  </label>
                  <input 
                     type="text" 
                     className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-gray-50 focus:bg-white"
                     placeholder="John Doe"
                  />
               </div>

               <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                     Email Address <span className="text-red-500">*</span>
                  </label>
                  <input 
                     type="email" 
                     className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-gray-50 focus:bg-white"
                     placeholder="name@example.com"
                  />
               </div>

               <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">
                     Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                     <input 
                        type={showPassword ? "text" : "password"}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-gray-50 focus:bg-white pr-10"
                        placeholder="••••••••"
                     />
                     <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                     >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                     </button>
                  </div>
               </div>
               
               <div className="flex items-center justify-between">
                  <div className="flex items-center">
                     <input id="terms" type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                     <label htmlFor="terms" className="ml-2 block text-sm text-gray-600">
                        I agree to the <a href="#" className="text-blue-600 hover:underline">Terms</a> and <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
                     </label>
                  </div>
               </div>

               <button 
                  type="submit" 
                  className="w-full py-3.5 px-4 bg-gray-600 hover:bg-gray-700 text-white text-sm font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
               >
                  Register Account
               </button>
            </div>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500 hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Illustration */}
      <div className="hidden lg:flex w-1/2 bg-[#fdf6e9] items-center justify-center relative overflow-hidden">
         {/* Decorative Circles */}
         <div className="absolute top-10 right-10 w-20 h-20 bg-orange-100 rounded-full opacity-50"></div>
         <div className="absolute bottom-20 left-20 w-32 h-32 bg-yellow-100 rounded-full opacity-50"></div>
         
         <div className="max-w-lg text-center p-8 relative z-10">
            <img 
               src="https://img.freepik.com/free-vector/health-professional-team-concept-illustration_114360-1618.jpg?w=740&t=st=1698223694~exp=1698224294~hmac=6217462725350357876356721663715112316315267156525166225225136151" 
               alt="Healthcare Team" 
               className="w-full h-auto mb-8 mix-blend-multiply" 
            />
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Manage Your Clinic with Ease</h3>
            <p className="text-gray-600 text-lg">
               Streamlined billing, patient management, and financial reporting all in one place.
            </p>
         </div>
      </div>
    </div>
  );
};

export default Register;
