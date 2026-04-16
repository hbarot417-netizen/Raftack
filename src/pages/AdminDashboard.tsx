import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Card, Button, Input, Select } from '../components/UI';
import { motion } from 'motion/react';
import { Users, Briefcase, Calendar, FileText, Search, Filter, MoreVertical, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../lib/utils';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<'leads' | 'seekers' | 'bookings' | 'users'>('leads');
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let collectionName = '';
    switch (activeTab) {
      case 'leads': collectionName = 'hire_talent_leads'; break;
      case 'seekers': collectionName = 'job_seekers'; break;
      case 'bookings': collectionName = 'bookings'; break;
      case 'users': collectionName = 'users'; break;
    }

    const q = query(collection(db, collectionName), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setData(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });

    return unsubscribe;
  }, [activeTab]);

  const updateStatus = async (id: string, newStatus: string) => {
    let collectionName = '';
    switch (activeTab) {
      case 'leads': collectionName = 'hire_talent_leads'; break;
      case 'seekers': collectionName = 'job_seekers'; break;
      case 'bookings': collectionName = 'bookings'; break;
    }
    const docRef = doc(db, collectionName, id);
    await updateDoc(docRef, { status: newStatus });
  };

  const deleteItem = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    let collectionName = '';
    switch (activeTab) {
      case 'leads': collectionName = 'hire_talent_leads'; break;
      case 'seekers': collectionName = 'job_seekers'; break;
      case 'bookings': collectionName = 'bookings'; break;
      case 'users': collectionName = 'users'; break;
    }
    await deleteDoc(doc(db, collectionName, id));
  };

  const filteredData = data.filter(item => {
    const searchStr = searchTerm.toLowerCase();
    return (
      (item.companyName?.toLowerCase().includes(searchStr)) ||
      (item.fullName?.toLowerCase().includes(searchStr)) ||
      (item.email?.toLowerCase().includes(searchStr)) ||
      (item.jobTitle?.toLowerCase().includes(searchStr))
    );
  });

  return (
    <div className="max-w-[1600px] mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-serif">Admin Control Panel</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Export Data</Button>
          <Button size="sm">System Settings</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Nav */}
        <div className="lg:col-span-1 space-y-2">
          <button
            onClick={() => setActiveTab('leads')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
              activeTab === 'leads' ? "bg-black text-white" : "hover:bg-gray-100 text-gray-600"
            )}
          >
            <Briefcase size={18} /> Hiring Leads
          </button>
          <button
            onClick={() => setActiveTab('seekers')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
              activeTab === 'seekers' ? "bg-black text-white" : "hover:bg-gray-100 text-gray-600"
            )}
          >
            <FileText size={18} /> Job Seekers
          </button>
          <button
            onClick={() => setActiveTab('bookings')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
              activeTab === 'bookings' ? "bg-black text-white" : "hover:bg-gray-100 text-gray-600"
            )}
          >
            <Calendar size={18} /> Bookings
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
              activeTab === 'users' ? "bg-black text-white" : "hover:bg-gray-100 text-gray-600"
            )}
          >
            <Users size={18} /> User Management
          </button>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3 space-y-6">
          <Card className="p-4 flex gap-4 items-center">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search by name, email, or company..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-black transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Filter size={16} /> Filter
            </Button>
          </Card>

          <Card className="overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Details</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredData.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-medium text-sm">{item.companyName || item.fullName || item.name}</span>
                          <span className="text-xs text-muted">{item.email}</span>
                          {item.jobTitle && <span className="text-xs text-accent mt-1">{item.jobTitle}</span>}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                          item.status === 'new' || item.status === 'pending' ? "bg-blue-50 text-blue-600" :
                          item.status === 'confirmed' || item.status === 'qualified' ? "bg-green-50 text-green-600" :
                          "bg-gray-50 text-gray-600"
                        )}>
                          {item.status || 'Active'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-500">
                        {item.createdAt ? format(new Date(item.createdAt), 'MMM d, yyyy') : 'N/A'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          {activeTab !== 'users' && (
                            <>
                              <button
                                onClick={() => updateStatus(item.id, 'qualified')}
                                className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                title="Approve/Qualify"
                              >
                                <CheckCircle size={18} />
                              </button>
                              <button
                                onClick={() => updateStatus(item.id, 'rejected')}
                                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Reject"
                              >
                                <XCircle size={18} />
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => deleteItem(item.id)}
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
