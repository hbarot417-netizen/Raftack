import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, Button, Input, Select } from '../components/UI';
import { collection, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../lib/firebase';
import { CheckCircle2, Upload, FileText, Linkedin, Globe, Briefcase } from 'lucide-react';

const FindJobs = () => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [resume, setResume] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    jobTitle: '',
    experience: '',
    skills: '',
    linkedinUrl: '',
    portfolioUrl: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResume(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      let resumeUrl = '';
      if (resume) {
        const resumeRef = ref(storage, `resumes/${Date.now()}_${resume.name}`);
        const uploadResult = await uploadBytes(resumeRef, resume);
        resumeUrl = await getDownloadURL(uploadResult.ref);
      }

      await addDoc(collection(db, 'job_seekers'), {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()),
        resumeUrl,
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
          <h1 className="text-4xl mb-4">Application Submitted</h1>
          <p className="text-muted text-lg mb-8">
            Thank you for applying. Our recruitment team will review your profile and match you with premium opportunities. Only serious candidates ready for immediate opportunities are prioritized.
          </p>
          <Button onClick={() => window.location.href = '/'}>Return Home</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl mb-4">Find Your Next Premium Role</h1>
        <p className="text-muted max-w-xl mx-auto">
          Join our network of high-performance professionals and get matched with top industry leaders.
        </p>
      </div>

      <Card className="p-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <h3 className="text-lg font-serif mb-4 flex items-center gap-2">
                <CheckCircle2 size={18} className="text-accent" />
                Personal Information
              </h3>
            </div>
            <Input label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} required />
            <Input label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} required />
            <Input label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} required />
            <Input label="Current Location" name="location" value={formData.location} onChange={handleChange} placeholder="City, State" />

            <div className="col-span-2 mt-4">
              <h3 className="text-lg font-serif mb-4 flex items-center gap-2">
                <Briefcase size={18} className="text-accent" />
                Professional Details
              </h3>
            </div>
            <Input label="Current/Target Job Title" name="jobTitle" value={formData.jobTitle} onChange={handleChange} required />
            <Input label="Total Experience" name="experience" value={formData.experience} onChange={handleChange} placeholder="e.g. 8 Years" />
            <div className="col-span-2">
              <Input label="Primary Skills (Comma separated)" name="skills" value={formData.skills} onChange={handleChange} placeholder="React, Node.js, AWS, etc." />
            </div>

            <div className="col-span-2 mt-4">
              <h3 className="text-lg font-serif mb-4 flex items-center gap-2">
                <Globe size={18} className="text-accent" />
                Links & Documents
              </h3>
            </div>
            <Input label="LinkedIn URL" name="linkedinUrl" value={formData.linkedinUrl} onChange={handleChange} placeholder="https://linkedin.com/in/..." />
            <Input label="Portfolio/GitHub URL" name="portfolioUrl" value={formData.portfolioUrl} onChange={handleChange} />
            
            <div className="col-span-2">
              <label className="text-sm font-medium text-black/70 ml-1 mb-1.5 block">Resume Upload (PDF/DOCX)</label>
              <div className="relative border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-black transition-colors cursor-pointer group">
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  accept=".pdf,.doc,.docx"
                />
                <div className="flex flex-col items-center gap-2">
                  <Upload className="text-gray-400 group-hover:text-black transition-colors" size={32} />
                  <p className="text-sm font-medium">
                    {resume ? resume.name : 'Click to upload or drag and drop'}
                  </p>
                  <p className="text-xs text-muted">PDF, DOCX up to 5MB</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-100 flex flex-col items-center">
            <p className="text-xs text-muted mb-6 text-center max-w-md">
              By submitting, you agree to be contacted by RafTack for premium job opportunities and career services.
            </p>
            <Button type="submit" className="px-12" isLoading={loading}>
              Submit Application
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default FindJobs;
