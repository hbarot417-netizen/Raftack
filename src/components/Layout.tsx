import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, profile, signOut } = useAuth();
  const location = useLocation();

  const navLinks = [
    { name: 'Hire Talent', href: '/hire' },
    { name: 'Find Jobs', href: '/jobs' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border h-20">
      <div className="max-w-[1400px] mx-auto px-10 h-full flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-[28px] font-serif font-bold tracking-tighter uppercase">RafTack</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                "text-[13px] font-bold uppercase tracking-[0.1em] transition-colors hover:text-accent",
                location.pathname === link.href ? "text-accent" : "text-primary"
              )}
            >
              {link.name}
            </Link>
          ))}
          
          <div className="flex items-center gap-6 ml-4">
            {user ? (
              <>
                <Link to="/dashboard" className="text-[13px] font-bold uppercase tracking-[0.1em] hover:text-accent">Dashboard</Link>
                <button onClick={() => signOut()} className="text-muted hover:text-red-500 transition-colors">
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-[13px] font-bold uppercase tracking-[0.1em] hover:text-accent">Login</Link>
                <Link to="/book" className="btn-primary py-3 px-6 text-[12px]">Book Consultation</Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={() => setIsOpen(!isOpen)} className="p-2">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-border px-10 pt-2 pb-6"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-[13px] font-bold uppercase tracking-[0.1em] py-3 border-b border-border"
                >
                  {link.name}
                </Link>
              ))}
              {user ? (
                <Link to="/dashboard" onClick={() => setIsOpen(false)} className="text-[13px] font-bold uppercase tracking-[0.1em] py-3 border-b border-border">Dashboard</Link>
              ) : (
                <Link to="/login" onClick={() => setIsOpen(false)} className="text-[13px] font-bold uppercase tracking-[0.1em] py-3 border-b border-border">Login</Link>
              )}
              <Link to="/book" onClick={() => setIsOpen(false)} className="btn-primary text-center mt-4">Book Consultation</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-primary text-[#888] h-12 flex items-center">
      <div className="max-w-[1400px] mx-auto px-10 w-full flex justify-between items-center text-[11px] font-bold uppercase tracking-[0.1em]">
        <div>&copy; 2026 RAFTACK LLC. ALL RIGHTS RESERVED.</div>
        <div className="hidden md:flex gap-8">
          <span>NEW YORK</span>
          <span>LONDON</span>
          <span>DUBAI</span>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
    </div>
  );
};
