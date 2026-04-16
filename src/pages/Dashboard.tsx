import React, { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { Card, Button } from '../components/UI';
import { motion } from 'motion/react';
import { LayoutDashboard, Briefcase, Calendar, Settings, Clock, CheckCircle, XCircle } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../lib/utils';

const Dashboard = () => {
  const { profile, user } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const bookingsQuery = query(collection(db, 'bookings'), where('userId', '==', user.uid));
    const unsubscribeBookings = onSnapshot(bookingsQuery, (snapshot) => {
      setBookings(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });

    // If client, maybe show their leads
    if (profile?.role === 'client') {
      const leadsQuery = query(collection(db, 'hire_talent_leads'), where('email', '==', user.email));
      const unsubscribeLeads = onSnapshot(leadsQuery, (snapshot) => {
        setLeads(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      });
      return () => {
        unsubscribeBookings();
        unsubscribeLeads();
      };
    }

    return () => unsubscribeBookings();
  }, [user, profile]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
      case 'qualified':
      case 'placed':
        return 'text-green-600 bg-green-50';
      case 'pending':
      case 'new':
        return 'text-blue-600 bg-blue-50';
      case 'cancelled':
      case 'rejected':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl mb-2">Welcome, {profile?.name}</h1>
          <p className="text-muted">Manage your requests, bookings, and profile from one place.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">Edit Profile</Button>
          {profile?.role === 'admin' && (
            <Button size="sm" onClick={() => window.location.href = '/admin'}>Admin Panel</Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stats */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Calendar size={24} />
            </div>
            <div>
              <p className="text-sm text-muted">Active Bookings</p>
              <p className="text-2xl font-bold">{bookings.filter(b => b.status === 'confirmed').length}</p>
            </div>
          </Card>
          <Card className="flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-xl">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-sm text-muted">Completed Sessions</p>
              <p className="text-2xl font-bold">{bookings.filter(b => b.status === 'completed').length}</p>
            </div>
          </Card>
          <Card className="flex items-center gap-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
              <Briefcase size={24} />
            </div>
            <div>
              <p className="text-sm text-muted">Active Requests</p>
              <p className="text-2xl font-bold">{leads.length}</p>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h3 className="text-xl font-serif mb-4 flex items-center gap-2">
              <Clock size={20} className="text-accent" />
              Recent Bookings
            </h3>
            <div className="space-y-4">
              {bookings.length === 0 ? (
                <Card className="text-center py-12">
                  <p className="text-muted mb-4">You haven't booked any consultations yet.</p>
                  <Button variant="outline" size="sm" onClick={() => window.location.href = '/book'}>Book Now</Button>
                </Card>
              ) : (
                bookings.map((booking) => (
                  <Card key={booking.id} className="flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">{booking.service}</h4>
                      <p className="text-sm text-muted">{format(new Date(booking.dateTime), 'PPP p')}</p>
                    </div>
                    <span className={cn("px-3 py-1 rounded-full text-xs font-medium", getStatusColor(booking.status))}>
                      {booking.status}
                    </span>
                  </Card>
                ))
              )}
            </div>
          </section>

          {profile?.role === 'client' && (
            <section>
              <h3 className="text-xl font-serif mb-4 flex items-center gap-2">
                <Briefcase size={20} className="text-accent" />
                Hiring Requests
              </h3>
              <div className="space-y-4">
                {leads.map((lead) => (
                  <Card key={lead.id} className="flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">{lead.jobTitle}</h4>
                      <p className="text-sm text-muted">{lead.companyName} • {lead.positionsCount} positions</p>
                    </div>
                    <span className={cn("px-3 py-1 rounded-full text-xs font-medium", getStatusColor(lead.status))}>
                      {lead.status}
                    </span>
                  </Card>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <Card>
            <h3 className="text-lg font-serif mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start text-sm" onClick={() => window.location.href = '/book'}>
                <Calendar size={16} className="mr-2" /> Book New Session
              </Button>
              <Button variant="ghost" className="w-full justify-start text-sm" onClick={() => window.location.href = '/hire'}>
                <Briefcase size={16} className="mr-2" /> Post Hiring Requirement
              </Button>
              <Button variant="ghost" className="w-full justify-start text-sm">
                <Settings size={16} className="mr-2" /> Account Settings
              </Button>
            </div>
          </Card>

          <Card className="bg-black text-white">
            <h3 className="text-lg font-serif mb-2">Need Help?</h3>
            <p className="text-sm text-white/60 mb-4">Our support team is available 24/7 for premium clients.</p>
            <Button variant="secondary" size="sm" className="w-full">Contact Support</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
