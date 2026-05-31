import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

export default function Dashboard() {
  const [inquiries, setInquiries] = useState([]);
  const [profile, setProfile] = useState({ name: '', category: '', location: '', contact: '' });
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [activities, setActivities] = useState(['Logged in successfully']);
  const [loading, setLoading] = useState(true);
  const [profileMessage, setProfileMessage] = useState('');
  const router = useRouter();

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const inqRes = await fetch('/api/inquiries');
        const inqData = await inqRes.json();
        if (inqData.success) setInquiries(inqData.data);

        const profRes = await fetch('/api/vendor/profile');
        const profData = await profRes.json();
        if (profData.success && profData.data) {
          setProfile({
            name: profData.data.name || '',
            category: profData.data.category || '',
            location: profData.data.location || '',
            contact: profData.data.contact || ''
          });
        }
      } catch (err) {
        console.error("Data loading error:", err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  const totalInquiries = inquiries.length;
  const confirmedEvents = inquiries.filter(inq => inq.status === 'Confirmed').length;
  const newAlerts = inquiries.filter(inq => inq.status === 'New').length;

  const handleStatusChange = async (inquiryId, newStatus) => {
    try {
      const res = await fetch('/api/inquiries/updateStatus', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inquiryId, newStatus })
      });
      const result = await res.json();
      if (result.success) {
        const target = inquiries.find(inq => inq._id === inquiryId);
        setInquiries(prev => prev.map(inq => inq._id === inquiryId ? { ...inq, status: newStatus } : inq));
        if (selectedInquiry && selectedInquiry._id === inquiryId) {
          setSelectedInquiry({ ...selectedInquiry, status: newStatus });
        }
        setActivities(prev => [`Updated ${target.clientName}'s status to ${newStatus}`, ...prev]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileMessage('Saving...');
    try {
      const res = await fetch('/api/vendor/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });
      const result = await res.json();
      if (result.success) {
        setProfileMessage('Profile updated successfully! ✅');
        setActivities(prev => ['Updated profile details', ...prev]);
      } else {
        setProfileMessage('Failed to update.');
      }
    } catch (err) {
      setProfileMessage('Server error.');
    }
  };

  /**
   * Logout handler: 
   * Calls the logout API to clear server-side session/cookies 
   * and triggers a full page redirect.
   */
  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.location.href = '/login';
    } catch (err) {
      console.error("Logout failed:", err);
      window.location.href = '/login';
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">Loading Dashboard Data...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 md:p-6 font-sans">
      <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-blue-400">StarVnt Vendor Hub</h1>
        <button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors">
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800 p-5 rounded-xl border border-slate-700">
          <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Inquiries</h3>
          <p className="text-3xl font-extrabold text-white mt-2">{totalInquiries}</p>
        </div>
        <div className="bg-slate-800 p-5 rounded-xl border border-slate-700">
          <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Confirmed Events</h3>
          <p className="text-3xl font-extrabold text-emerald-400 mt-2">{confirmedEvents}</p>
        </div>
        <div className="bg-slate-800 p-5 rounded-xl border border-slate-700">
          <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">New Alerts</h3>
          <p className="text-3xl font-extrabold text-amber-400 mt-2">{newAlerts}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {selectedInquiry && (
            <div className="bg-slate-800 p-6 rounded-xl border-2 border-blue-500 shadow-xl">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-blue-400">Inquiry Details Page View</h2>
                <button onClick={() => setSelectedInquiry(null)} className="text-xs bg-slate-700 px-3 py-1.5 rounded hover:bg-slate-600">
                  ← Back to List
                </button>
              </div>
              <div className="space-y-3 text-sm bg-slate-900 p-4 rounded-lg border border-slate-700">
                <p><span className="text-slate-400 font-semibold">Client Name:</span> <span className="text-white font-bold text-base">{selectedInquiry.clientName}</span></p>
                <p><span className="text-slate-400 font-semibold">Target Event Date:</span> {selectedInquiry.eventDate}</p>
                <p><span className="text-slate-400 font-semibold">Event Type:</span> {selectedInquiry.eventType}</p>
                <p><span className="text-slate-400 font-semibold">Budget Offered:</span> <span className="text-emerald-400 font-bold">₹{selectedInquiry.budget}</span></p>
                <p><span className="text-slate-400 font-semibold">Client Requirements:</span> <span className="text-slate-300 italic">"{selectedInquiry.note}"</span></p>
                <p className="pt-2"><span className="text-slate-400 font-semibold">Current Status:</span> <span className="px-2 py-0.5 rounded text-xs font-bold bg-slate-800 text-amber-400 border border-amber-500/30">{selectedInquiry.status}</span></p>
              </div>
            </div>
          )}

          <div>
            <h2 className="text-lg font-bold text-white mb-4">Event Inquiries</h2>
            <div className="space-y-4">
              {inquiries.map((inq) => (
                <div key={inq._id} onClick={() => setSelectedInquiry(inq)} className="bg-slate-800 p-4 rounded-xl border border-slate-700 cursor-pointer transition-all hover:border-blue-500">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-white text-base">{inq.clientName}</h4>
                    <span className="text-xs font-mono bg-slate-700 px-2 py-0.5 rounded text-slate-300">{inq.eventDate}</span>
                  </div>
                  <p className="text-xs font-semibold text-blue-400 my-1">{inq.eventType} • ₹{inq.budget}</p>
                  <p className="text-xs text-slate-400 italic line-clamp-1">"{inq.note}"</p>
                  
                  <div className="mt-3 pt-3 border-t border-slate-700 flex flex-wrap gap-1.5" onClick={(e) => e.stopPropagation()}>
                    {['New', 'Contacted', 'Confirmed', 'Rejected'].map((statusOption) => (
                      <button
                        key={statusOption}
                        onClick={() => handleStatusChange(inq._id, statusOption)}
                        className={`text-[11px] px-2.5 py-1 rounded font-bold transition-all ${
                          inq.status === statusOption ? 'bg-blue-500 text-white shadow-sm' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                        }`}
                      >
                        {statusOption}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800 p-5 rounded-xl border border-slate-700">
            <h2 className="text-lg font-bold text-white mb-3">My Vendor Profile</h2>
            <form onSubmit={handleProfileUpdate} className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Company/Vendor Name</label>
                <input type="text" value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500" required />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Service Category</label>
                <input type="text" value={profile.category} onChange={(e) => setProfile({...profile, category: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Base Location</label>
                <input type="text" value={profile.location} onChange={(e) => setProfile({...profile, location: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Contact No.</label>
                <input type="text" value={profile.contact} onChange={(e) => setProfile({...profile, contact: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500" />
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg text-xs transition-colors shadow-md mt-1">
                Save Changes
              </button>
              {profileMessage && <p className="text-xs text-amber-400 mt-2 text-center font-medium">{profileMessage}</p>}
            </form>
          </div>

          <div className="bg-slate-800 p-5 rounded-xl border border-slate-700">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 border-b border-slate-700 pb-2">Recent Activity</h3>
            <div className="space-y-2 max-h-[180px] overflow-y-auto">
              {activities.map((act, index) => (
                <div key={index} className="text-xs bg-slate-900 p-2 rounded border border-slate-800 text-slate-300 flex items-start gap-2">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>{act}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}