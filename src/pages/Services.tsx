import React from 'react';
import { Card, Button } from '../components/UI';
import { motion } from 'motion/react';
import { Code, Users, Briefcase, Search, FileText, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'IT Staffing',
    icon: Code,
    desc: 'Specialized recruitment for software engineering, cloud architecture, data science, and cybersecurity.',
    features: ['Full-stack Developers', 'DevOps Engineers', 'AI/ML Specialists', 'Project Managers'],
  },
  {
    title: 'Executive Search',
    icon: Users,
    desc: 'Bespoke headhunting for C-suite, VP, and Director-level roles across diverse industries.',
    features: ['Confidential Search', 'Leadership Assessment', 'Global Talent Pool', 'Onboarding Support'],
  },
  {
    title: 'Contract Hiring',
    icon: Briefcase,
    desc: 'Flexible, project-based staffing solutions to help your business scale rapidly without long-term overhead.',
    features: ['Short-term Contracts', 'Project-based Teams', 'Contract-to-Hire', 'Payroll Management'],
  },
  {
    title: 'Non-IT Recruitment',
    icon: Search,
    desc: 'Comprehensive hiring solutions for Finance, Healthcare, Manufacturing, and Operations.',
    features: ['Finance & Accounting', 'Healthcare Professionals', 'Supply Chain Experts', 'HR & Admin'],
  },
  {
    title: 'Career Services',
    icon: FileText,
    desc: 'Professional resume writing, LinkedIn optimization, and interview coaching for high-level candidates.',
    features: ['ATS-friendly Resumes', 'LinkedIn Branding', 'Interview Simulation', 'Salary Negotiation'],
  },
  {
    title: 'Business Consulting',
    icon: TrendingUp,
    desc: 'Strategic advisory on organizational structure, hiring workflows, and talent retention strategies.',
    features: ['Hiring Audits', 'Retention Strategy', 'Employer Branding', 'Market Analysis'],
  },
];

const Services = () => {
  return (
    <div className="py-32 px-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-24">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="editorial-h1"
          >
            Our Solutions.
          </motion.h1>
          <p className="text-xl text-muted max-w-2xl leading-relaxed">
            We provide a comprehensive suite of talent and consulting services designed to drive business excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full flex flex-col p-10 border-border hover:border-accent transition-all duration-500">
                <div className="w-12 h-12 border border-border flex items-center justify-center text-accent mb-8">
                  <service.icon size={24} />
                </div>
                <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
                <p className="text-muted mb-8 flex-grow leading-relaxed">{service.desc}</p>
                <ul className="space-y-3 mb-10">
                  {service.features.map((feature, j) => (
                    <li key={j} className="text-xs font-bold uppercase tracking-wider flex items-center gap-3 text-primary/70">
                      <span className="text-accent">◆</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/book">
                  <Button variant="outline" className="w-full">
                    Enquire Now <ArrowRight className="ml-2" size={14} />
                  </Button>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
