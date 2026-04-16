import React from 'react';
import { motion } from 'motion/react';
import { Button, Card } from '../components/UI';
import { ChevronRight, Users, Target, Zap, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-[calc(100vh-80px-48px)]">
      <main className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] min-h-full">
        {/* Hero Content */}
        <section className="hero-content p-10 lg:p-20 border-r border-border flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="tagline">Excellence in Human Capital</div>
            <h1 className="editorial-h1">
              Curating the next generation of elite talent.
            </h1>
            <p className="text-lg text-muted max-w-[500px] mb-10 leading-relaxed">
              Premium recruitment and business consulting solutions designed for high-performance organizations and ambitious professionals.
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              <Link to="/hire">
                <Button variant="outline" className="px-10 py-4">Hire Talent</Button>
              </Link>
              <Link to="/jobs">
                <Button className="px-10 py-4">Find Jobs</Button>
              </Link>
            </div>
            
            <div className="trusted-by">
              <p className="text-[11px] uppercase tracking-[0.15em] text-muted mb-4">Trusted by Industry Leaders</p>
              <div className="flex flex-wrap gap-8 opacity-40 font-serif font-bold text-lg">
                <span>FORTUNE</span>
                <span>STRATOS</span>
                <span>MODERN</span>
                <span>VANTAGE</span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Sidebar */}
        <section className="sidebar p-10 lg:p-20 bg-[#fafafa] flex flex-col gap-12">
          <div className="stat-grid flex gap-10">
            <div className="stat-card border-b border-border pb-6 flex-1">
              <div className="font-serif text-[48px] leading-none mb-1">48h</div>
              <div className="text-[12px] uppercase tracking-[0.1em] text-muted">Avg. Time to Hire</div>
            </div>
            <div className="stat-card border-b border-border pb-6 flex-1">
              <div className="font-serif text-[48px] leading-none mb-1">94%</div>
              <div className="text-[12px] uppercase tracking-[0.1em] text-muted">Client Retention</div>
            </div>
          </div>

          <div className="service-preview grid grid-cols-2 gap-5">
            {[
              { title: 'IT Staffing', sub: 'Engineers & Data Scientists' },
              { title: 'Executive', sub: 'C-Suite & Board Members' },
              { title: 'Consulting', sub: 'Scale & Strategy' },
              { title: 'Career', sub: 'Resume & Branding' },
            ].map((service, i) => (
              <div key={i} className="service-item bg-white border border-border p-5 flex flex-col gap-2">
                <div className="text-accent text-xl">◆</div>
                <div className="font-bold text-sm">{service.title}</div>
                <div className="text-[12px] text-muted">{service.sub}</div>
              </div>
            ))}
          </div>

          <div className="booking-banner bg-accent text-white p-8 mt-auto relative overflow-hidden">
            <h3 className="font-serif text-2xl mb-2">Ready to grow?</h3>
            <p className="text-sm opacity-90 mb-4">Schedule a 30-minute discovery call with our partners.</p>
            <Link to="/book" className="text-white font-bold underline text-[13px] uppercase tracking-wider flex items-center gap-2">
              Select a slot <ChevronRight size={16} />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
