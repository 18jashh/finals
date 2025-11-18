import React, { useState } from 'react';
import { User, Complaint, FeedbackEntry, Testimonial, Language, ComplaintStatus, EligibilityCheckSubmission } from '../types';

type AdminView = 'dashboard' | 'users' | 'complaints' | 'feedback' | 'testimonials' | 'eligibility_checks';

interface AdminDashboardProps {
  users: User[];
  complaints: Complaint[];
  feedback: FeedbackEntry[];
  testimonials: Testimonial[];
  eligibilitySubmissions: EligibilityCheckSubmission[];
  onUpdateComplaintStatus: (complaintId: string, newStatus: ComplaintStatus) => void;
  onPublishFeedback: (feedbackId: number) => void;
  onLogout: () => void;
  language: Language;
  setTestimonials: React.Dispatch<React.SetStateAction<Testimonial[]>>;
  setFeedback: React.Dispatch<React.SetStateAction<FeedbackEntry[]>>;
}

const ICONS = {
    dashboard: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
    users: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A10.004 10.004 0 0012 16.5a10.004 10.004 0 00-3-5.197m0 0l-1.06-1.06" /></svg>,
    complaints: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
    feedback: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>,
    testimonials: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    eligibility_checks: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>,
    logout: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
};

const AdminDashboard: React.FC<AdminDashboardProps> = (props) => {
  const { users, complaints, feedback, testimonials, eligibilitySubmissions, onUpdateComplaintStatus, onPublishFeedback, onLogout, language, setTestimonials, setFeedback } = props;
  const [activeView, setActiveView] = useState<AdminView>('dashboard');
  
  const SIDEBAR_ITEMS = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'users', label: 'Users' },
    { id: 'complaints', label: 'Complaints' },
    { id: 'feedback', label: 'Feedback' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'eligibility_checks', label: 'Yojana Checks'}
  ] as const;

  const getStatusChip = (status: ComplaintStatus) => {
    const baseClasses = "px-2 py-1 text-xs font-semibold rounded-full";
    switch (status) {
      case 'Pending': return <span className={`${baseClasses} text-yellow-800 bg-yellow-200`}>Pending</span>;
      case 'In Progress': return <span className={`${baseClasses} text-blue-800 bg-blue-200`}>In Progress</span>;
      case 'Resolved': return <span className={`${baseClasses} text-green-800 bg-green-200`}>Resolved</span>;
      default: return null;
    }
  };

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <div>
            <h2 className="text-2xl font-bold mb-4">Dashboard Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-gray-500">Total Users</h3>
                <p className="text-3xl font-bold">{users.length}</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-gray-500">Pending Complaints</h3>
                <p className="text-3xl font-bold">{complaints.filter(c => c.statusHistory[0].status === 'Pending').length}</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-gray-500">Yojana Checks</h3>
                <p className="text-3xl font-bold">{eligibilitySubmissions.length}</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-gray-500">Published Testimonials</h3>
                <p className="text-3xl font-bold">{testimonials.length}</p>
              </div>
            </div>
          </div>
        );
      case 'users':
        return (
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">User Management</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50"><tr><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mobile</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ward</th></tr></thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {users.map(user => <tr key={user.mobile}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.mobile}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.ward[language]}</td>
                        </tr>)}
                    </tbody>
                </table>
            </div>
          </div>
        );
      case 'complaints':
        return (
            <div className="bg-white p-4 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4">Complaint Management</h2>
                <div className="space-y-2">
                    {complaints.map(c => <div key={c.id} className="border p-3 rounded-md">
                        <div className="flex justify-between items-start">
                           <div>
                            <p className="font-semibold">{c.category[language]} <span className="text-xs text-gray-500">({c.username})</span></p>
                            <p className="text-sm text-gray-600">{c.description}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                {getStatusChip(c.statusHistory[0].status)}
                                <select onChange={(e) => onUpdateComplaintStatus(c.id, e.target.value as ComplaintStatus)} value={c.statusHistory[0].status} className="text-xs rounded border-gray-300">
                                    <option>Pending</option><option>In Progress</option><option>Resolved</option>
                                </select>
                            </div>
                        </div>
                    </div>)}
                </div>
            </div>
        );
      case 'feedback':
         return (
            <div className="bg-white p-4 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4">Feedback Review</h2>
                <div className="space-y-2">
                    {feedback.map(f => <div key={f.id} className="border p-3 rounded-md flex justify-between items-center">
                        <div>
                            <p className="font-semibold">{f.name} <span className="font-normal text-yellow-500">{'★'.repeat(f.rating)}</span></p>
                            <p className="text-sm text-gray-600">{f.comment[language]}</p>
                        </div>
                        <div>
                            {f.published ? <span className="text-xs text-green-600 font-semibold">Published</span> : <button onClick={() => onPublishFeedback(f.id)} className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600">Publish</button>}
                        </div>
                    </div>)}
                </div>
            </div>
        );
      case 'testimonials':
         return (
            <div className="bg-white p-4 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4">Testimonial Management</h2>
                <div className="space-y-2">
                    {testimonials.map(t => <div key={t.id} className="border p-3 rounded-md flex justify-between items-center">
                        <div>
                            <p className="font-semibold">{t.name}</p>
                            <p className="text-sm text-gray-600 italic">"{t.quote[language]}"</p>
                        </div>
                         <button onClick={() => setTestimonials(prev => prev.filter(item => item.id !== t.id))} className="text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">Delete</button>
                    </div>)}
                </div>
            </div>
        );
      case 'eligibility_checks':
        return (
            <div className="bg-white p-4 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4">Yojana Eligibility Checks</h2>
                <div className="space-y-4">
                    {eligibilitySubmissions.length === 0 ? <p className="text-gray-500">No submissions yet.</p> :
                     eligibilitySubmissions.map(sub => (
                         <div key={sub.id} className="border p-4 rounded-md bg-gray-50">
                             <div className="flex justify-between items-center border-b pb-2 mb-2">
                                <p className="font-bold text-gray-800">{sub.formData.name}</p>
                                <p className="text-xs text-gray-500">{new Date(sub.checkedAt).toLocaleString()}</p>
                             </div>
                             <div>
                                <h4 className="font-semibold text-sm mb-1">Eligible Schemes ({sub.eligibleSchemes.length}):</h4>
                                {sub.eligibleSchemes.length > 0 ? (
                                    <ul className="list-disc list-inside text-sm text-green-700">
                                        {sub.eligibleSchemes.map(s => <li key={s.id}>{s.name_en}</li>)}
                                    </ul>
                                ) : <p className="text-sm text-gray-600">None</p>}
                             </div>
                             <details className="mt-2 text-xs">
                                <summary className="cursor-pointer text-blue-600">View Full Submission</summary>
                                <pre className="mt-2 p-2 bg-gray-200 rounded text-gray-700 text-[10px] overflow-auto">
                                    {JSON.stringify(sub.formData, null, 2)}
                                </pre>
                             </details>
                         </div>
                     ))
                    }
                </div>
            </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-white text-gray-800 flex flex-col shadow-lg">
        <div className="p-4 border-b flex items-center">
             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Bow_and_Arrow_Shivsena.svg/1200px-Bow_and_Arrow_Shivsena.svg.png" alt="Logo" className="w-8 h-8 mr-3"/>
            <h1 className="text-xl font-bold text-orange-600">Admin Panel</h1>
        </div>
        <nav className="flex-grow pt-4">
          {SIDEBAR_ITEMS.map(item => (
            <button key={item.id} onClick={() => setActiveView(item.id as AdminView)} className={`w-full flex items-center px-4 py-3 text-left transition-colors ${activeView === item.id ? 'bg-orange-100 text-orange-700 border-r-4 border-orange-500' : 'hover:bg-gray-100'}`}>
                {ICONS[item.id]} {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t">
          <button onClick={onLogout} className="w-full flex items-center px-4 py-3 text-left text-gray-600 hover:bg-gray-100 rounded-md">
            {ICONS.logout} Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 p-6 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default AdminDashboard;