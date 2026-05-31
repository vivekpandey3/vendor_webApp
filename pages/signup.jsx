import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function Signup() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', category: '', location: '', contact: ''
  });
  const [showPassword, setShowPassword] = useState(false); // Toggle state
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setSuccess('Account created successfully!');
        setTimeout(() => router.push('/login'), 2000);
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError('Connection failure. Please retry.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto w-full max-w-md">
        <h2 className="mt-6 text-center text-3xl font-black text-gray-900 tracking-tight">
          Create Vendor Account
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto w-full max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-xl sm:px-10 border border-gray-100">
          
          {error && <div className="mb-4 text-sm bg-red-50 text-red-600 border border-red-200 p-3 rounded-lg font-medium">⚠️ {error}</div>}
          {success && <div className="mb-4 text-sm bg-green-50 text-green-600 border border-green-200 p-3 rounded-lg font-medium">✅ {success}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Full Name *</label>
              <input type="text" required className="mt-1 w-full border p-2.5 rounded-lg text-sm bg-gray-50 focus:bg-white focus:ring-1 focus:ring-blue-500 outline-none" placeholder="Vivek Kumar" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Email Address *</label>
              <input type="email" required className="mt-1 w-full border p-2.5 rounded-lg text-sm bg-gray-50 focus:bg-white focus:ring-1 focus:ring-blue-500 outline-none" placeholder="vendor@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>

            {/* Password Field with Show/Hide toggle */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Password *</label>
              <div className="relative mt-1">
                <input 
                  type={showPassword ? "text" : "password"} 
                  required 
                  className="w-full border p-2.5 rounded-lg text-sm bg-gray-50 focus:bg-white focus:ring-1 focus:ring-blue-500 outline-none" 
                  placeholder="••••••••" 
                  value={formData.password} 
                  onChange={e => setFormData({...formData, password: e.target.value})} 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-[10px] font-bold text-blue-600 uppercase hover:underline"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase">Category</label>
                <input type="text" className="mt-1 w-full border p-2.5 rounded-lg text-sm bg-gray-50 focus:bg-white focus:ring-1 focus:ring-blue-500 outline-none" placeholder="Catering, Decor etc." value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase">Contact No.</label>
                <input type="text" className="mt-1 w-full border p-2.5 rounded-lg text-sm bg-gray-50 focus:bg-white focus:ring-1 focus:ring-blue-500 outline-none" placeholder="9876543210" value={formData.contact} onChange={e => setFormData({...formData, contact: e.target.value})} />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Base Location</label>
              <input type="text" className="mt-1 w-full border p-2.5 rounded-lg text-sm bg-gray-50 focus:bg-white focus:ring-1 focus:ring-blue-500 outline-none" placeholder="Mumbai, India" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
            </div>

            <button type="submit" className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition duration-150 mt-4">
              Register Vendor
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link href="/login" className="font-bold text-blue-600 hover:text-blue-500">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}