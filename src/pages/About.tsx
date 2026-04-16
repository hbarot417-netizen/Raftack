import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Card, Button } from '../components/UI';
import { Shield, Target, Zap, Award, Globe, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="py-32 px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="tagline">Our Story</div>
            <h1 className="editorial-h1">
              Driven by Precision, Defined by Results.
            </h1>
            <p className="text-lg text-muted leading-relaxed mb-6">
              RafTack was founded on a simple premise: the traditional recruitment model is broken. In an era of automated keyword matching, the human element of high-performance talent acquisition has been lost.
            </p>
            <p className="text-lg text-muted leading-relaxed">
              We built RafTack to be different. We don't just fill seats; we build teams. We don't just find jobs; we accelerate careers. Our mission is to connect the world's most ambitious organizations with the talent that will define their future.
            </p>
          </motion.div>
          <div className="relative">
            <div className="aspect-square bg-gray-100 rounded-[4px] overflow-hidden border border-border">
              <img 
                src="https://picsum.photos/seed/office/800/800" 
                alt="RafTack Office" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-primary text-white p-10 rounded-[4px] hidden md:block">
              <p className="font-serif text-5xl mb-1">15+</p>
              <p className="text-[11px] text-white/60 uppercase tracking-widest font-bold">Years Experience</p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-40">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Our Core Values.</h2>
            <p className="text-muted text-lg">The principles that guide every placement and consultation.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: 'Integrity First', icon: Shield, desc: 'We operate with radical transparency. If a candidate isn\'t a perfect fit, we\'ll tell you.' },
              { title: 'Excellence Only', icon: Award, desc: 'We only work with the top 5% of talent. Our standards are uncompromising.' },
              { title: 'Global Vision', icon: Globe, desc: 'Talent knows no borders. We connect organizations with the best minds globally.' },
            ].map((value, i) => (
              <Card key={i} className="p-10 border-border">
                <div className="w-12 h-12 border border-border text-accent flex items-center justify-center mb-8">
                  <value.icon size={24} />
                </div>
                <h4 className="text-2xl font-serif mb-4">{value.title}</h4>
                <p className="text-muted leading-relaxed">{value.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Team CTA */}
        <div className="bg-[#fafafa] border border-border p-12 md:p-24 text-center">
          <h2 className="text-4xl md:text-5xl mb-8">Join the RafTack Network.</h2>
          <p className="text-xl text-muted mb-12 max-w-2xl mx-auto leading-relaxed">
            Whether you're looking to build a world-class team or find your next career-defining role, we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/hire">
              <Button size="lg" className="px-12">Hire Talent</Button>
            </Link>
            <Link to="/jobs">
              <Button variant="outline" size="lg" className="px-12">Join as Candidate</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
