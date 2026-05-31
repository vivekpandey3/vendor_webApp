import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Toggle state
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.success) {
        // Hard refresh for better middleware handling
        window.location.href = '/dashboard';
      } else {
        setError(data.message || 'Authentication failed');
      }
    } catch (err) {
      setError('Connection failure. Please retry.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-950 to-gray-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto w-full max-w-md text-center">
        <h2 className="text-3xl font-black text-white tracking-tight">StarVnt Vendor Portal</h2>
        <p className="mt-2 text-sm text-indigo-200">Manage business operations efficiently</p>
      </div>

      <div className="mt-8 sm:mx-auto w-full max-w-md">
        <div className="bg-white py-8 px-4 shadow-2xl sm:rounded-2xl sm:px-10 border border-gray-100 mx-4 sm:mx-0">
          
          {error && (
            <div className="mb-4 text-sm bg-red-50 text-red-600 border border-red-200 p-3 rounded-xl font-medium">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Email Address</label>
              <input 
                type="email" 
                required 
                className="mt-1 w-full border border-gray-200 p-3 rounded-xl text-sm bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                placeholder="vendor@starvnt.com" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
              />
            </div>

            {/* Password Field with Show/Hide toggle */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Password</label>
              <div className="relative mt-1">
                <input 
                  type={showPassword ? "text" : "password"} 
                  required 
                  className="w-full border border-gray-200 p-3 rounded-xl text-sm bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                  placeholder="••••••••" 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-[10px] font-bold text-blue-600 uppercase hover:underline"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full flex justify-center py-3 px-4 rounded-xl shadow-md text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.98] transition-all mt-6"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-500 border-t pt-4 border-gray-100">
            New Here? {' '}
            <Link href="/signup" className="font-bold text-blue-600 hover:text-blue-500 underline decoration-2">
              (Sign Up)
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}