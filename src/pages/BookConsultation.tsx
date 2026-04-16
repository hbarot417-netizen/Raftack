import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, Button, Input, Select } from '../components/UI';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { format, addDays, startOfToday } from 'date-fns';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const BookConsultation = () => {
  const { user, profile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedDate, setSelectedDate] = useState(format(addDays(new Date(), 1), 'yyyy-MM-dd'));
  const [selectedTime, setSelectedTime] = useState('10:00');
  const [service, setService] = useState('Business Consulting');
  const [duration, setDuration] = useState(30);

  const timeSlots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      window.location.href = '/login';
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        userId: user.uid,
        userName: profile?.name,
        userEmail: user.email,
        service,
        duration,
        dateTime: `${selectedDate}T${selectedTime}:00`,
        status: 'pending',
        createdAt: new Date().toISOString(),
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4 text-center">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <CheckCircle2 size={80} className="text-green-500 mx-auto mb-6" />
          <h1 className="text-4xl mb-4">Consultation Booked</h1>
          <p className="text-muted text-lg mb-8">
            Your session has been scheduled for {format(new Date(selectedDate), 'PPP')} at {selectedTime}. You will receive a confirmation email with the meeting link shortly.
          </p>
          <Button onClick={() => window.location.href = '/dashboard'}>Go to Dashboard</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl mb-4">Book a Strategy Session</h1>
        <p className="text-muted max-w-xl mx-auto">
          Schedule a one-on-one consultation with our expert advisors to discuss your hiring or career goals.
        </p>
      </div>

      {!user && (
        <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-center gap-3 mb-8">
          <AlertCircle className="text-blue-600" size={20} />
          <p className="text-sm text-blue-700">Please <Link to="/login" className="font-bold underline">login</Link> to book a consultation.</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select label="Service Type" value={service} onChange={(e) => setService(e.target.value)}>
                  <option value="Business Consulting">Business Consulting</option>
                  <option value="Hiring Strategy">Hiring Strategy</option>
                  <option value="Career Coaching">Career Coaching</option>
                  <option value="Resume Review">Resume Review</option>
                </Select>
                <Select label="Duration" value={duration} onChange={(e) => setDuration(Number(e.target.value))}>
                  <option value={30}>30 Minutes</option>
                  <option value={60}>60 Minutes</option>
                  <option value={90}>90 Minutes</option>
                </Select>
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium text-black/70 ml-1">Select Date</label>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                  {[...Array(7)].map((_, i) => {
                    const date = addDays(new Date(), i + 1);
                    const dateStr = format(date, 'yyyy-MM-dd');
                    const isSelected = selectedDate === dateStr;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSelectedDate(dateStr)}
                        className={cn(
                          "flex flex-col items-center p-3 rounded-xl border transition-all",
                          isSelected ? "bg-black text-white border-black" : "bg-white border-gray-100 hover:border-black/20"
                        )}
                      >
                        <span className="text-[10px] uppercase opacity-60">{format(date, 'EEE')}</span>
                        <span className="text-lg font-bold">{format(date, 'd')}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium text-black/70 ml-1">Select Time Slot</label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={cn(
                        "py-3 rounded-xl border text-sm font-medium transition-all",
                        selectedTime === time ? "bg-black text-white border-black" : "bg-white border-gray-100 hover:border-black/20"
                      )}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <Button type="submit" className="w-full" isLoading={loading} disabled={!user}>
                  Confirm Booking
                </Button>
                <p className="text-[10px] text-center text-muted mt-4">
                  *Advance notice: 24 hours. Cancellation: 12 hours prior.
                </p>
              </div>
            </form>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-gray-50 border-none">
            <h3 className="text-lg font-serif mb-4">Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Service</span>
                <span className="font-medium">{service}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Duration</span>
                <span className="font-medium">{duration} mins</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Date</span>
                <span className="font-medium">{format(new Date(selectedDate), 'MMM d, yyyy')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Time</span>
                <span className="font-medium">{selectedTime}</span>
              </div>
              <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
                <span className="text-sm font-bold">Total</span>
                <span className="text-lg font-bold">Free</span>
              </div>
            </div>
          </Card>

          <div className="p-6 bg-accent/5 rounded-2xl border border-accent/10">
            <h4 className="text-accent font-bold text-sm mb-2">Expert Consultation</h4>
            <p className="text-xs text-accent/70 leading-relaxed">
              Our consultants have 15+ years of experience in global staffing and business growth.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookConsultation;
