import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, Button, Input, Select } from '../components/UI';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { CheckCircle2, ChevronRight, ChevronLeft, Building2, User, Briefcase, DollarSign, Clock } from 'lucide-react';
import { cn } from '../lib/utils';

const steps = [
  { title: 'Company', icon: Building2 },
  { title: 'Contact', icon: User },
  { title: 'Role', icon: Briefcase },
  { title: 'Budget', icon: DollarSign },
  { title: 'Timeline', icon: Clock },
];

const HireTalent = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    industry: '',
    website: '',
    companySize: '',
    location: '',
    contactName: '',
    designation: '',
    email: '',
    phone: '',
    jobTitle: '',
    positionsCount: 1,
    employmentType: 'Full-time',
    experience: '',
    salaryRange: '',
    urgency: 'Immediate',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await addDoc(collection(db, 'hire_talent_leads'), {
        ...formData,
        status: 'new',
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
          <h1 className="text-4xl mb-4">Requirement Received</h1>
          <p className="text-muted text-lg mb-8">
            Our talent specialists are reviewing your requirements. We work exclusively with pre-qualified, high-performance talent. Expect curated candidates within 48–72 hours.
          </p>
          <Button onClick={() => window.location.href = '/'}>Return Home</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl mb-4">Hire Top-Tier Talent</h1>
        <p className="text-muted max-w-xl mx-auto">
          Share your precise requirements to get curated candidates within 48–72 hours.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="flex justify-between mb-12 relative">
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-100 -translate-y-1/2 z-0" />
        {steps.map((step, idx) => (
          <div key={idx} className="relative z-10 flex flex-col items-center">
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
              idx <= currentStep ? "bg-black text-white" : "bg-white border border-gray-200 text-gray-400"
            )}>
              <step.icon size={18} />
            </div>
            <span className={cn(
              "text-xs mt-2 font-medium",
              idx <= currentStep ? "text-black" : "text-gray-400"
            )}>
              {step.title}
            </span>
          </div>
        ))}
      </div>

      <Card className="p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {currentStep === 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Company Name" name="companyName" value={formData.companyName} onChange={handleChange} placeholder="RafTack LLC" />
                <Select label="Industry" name="industry" value={formData.industry} onChange={handleChange}>
                  <option value="">Select Industry</option>
                  <option value="IT">IT & Tech</option>
                  <option value="Finance">Finance</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Manufacturing">Manufacturing</option>
                </Select>
                <Input label="Website" name="website" value={formData.website} onChange={handleChange} placeholder="https://..." />
                <Input label="Location" name="location" value={formData.location} onChange={handleChange} placeholder="City, State" />
              </div>
            )}

            {currentStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Full Name" name="contactName" value={formData.contactName} onChange={handleChange} />
                <Input label="Designation" name="designation" value={formData.designation} onChange={handleChange} />
                <Input label="Work Email" name="email" type="email" value={formData.email} onChange={handleChange} />
                <Input label="Phone (WhatsApp Preferred)" name="phone" value={formData.phone} onChange={handleChange} />
              </div>
            )}

            {currentStep === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Job Title" name="jobTitle" value={formData.jobTitle} onChange={handleChange} />
                <Input label="Number of Positions" name="positionsCount" type="number" value={formData.positionsCount} onChange={handleChange} />
                <Select label="Employment Type" name="employmentType" value={formData.employmentType} onChange={handleChange}>
                  <option value="Full-time">Full-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Part-time">Part-time</option>
                </Select>
                <Input label="Experience Required" name="experience" value={formData.experience} onChange={handleChange} placeholder="e.g. 5+ Years" />
              </div>
            )}

            {currentStep === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Salary Range" name="salaryRange" value={formData.salaryRange} onChange={handleChange} placeholder="e.g. $100k - $120k" />
                <p className="col-span-2 text-sm text-muted">We ensure candidates match your budget expectations while maintaining high quality.</p>
              </div>
            )}

            {currentStep === 4 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select label="Joining Timeline" name="urgency" value={formData.urgency} onChange={handleChange}>
                  <option value="Immediate">Immediate</option>
                  <option value="15 Days">Within 15 Days</option>
                  <option value="30 Days">Within 30 Days</option>
                  <option value="Flexible">Flexible</option>
                </Select>
                <div className="col-span-2 p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <p className="text-sm text-blue-700">
                    <strong>Note:</strong> We work exclusively with pre-qualified talent. Share precise requirements to get curated candidates within 48–72 hours.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between mt-12 pt-8 border-t border-gray-100">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 0 || loading}
            className="flex items-center gap-2"
          >
            <ChevronLeft size={18} /> Back
          </Button>
          
          {currentStep === steps.length - 1 ? (
            <Button onClick={handleSubmit} isLoading={loading} className="px-10">
              Submit Requirements
            </Button>
          ) : (
            <Button onClick={nextStep} className="flex items-center gap-2 px-10">
              Next Step <ChevronRight size={18} />
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};

export default HireTalent;
