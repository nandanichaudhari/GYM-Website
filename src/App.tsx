/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronRight, Phone, Mail, Instagram, Facebook, Twitter, MapPin, Calculator, Send, MessageCircle, Star, Plus, Minus, Check, Clock, ChevronLeft, ShieldCheck } from 'lucide-react';
import { PROGRAMS, PRICING_PLANS, TRAINERS, TESTIMONIALS, FACILITIES, FAQS, GALLERY } from './constants';
import AIAssistant from './components/AIAssistant';
import AdminDashboard from './components/AdminDashboard';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Programs', href: '#programs' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-dark/90 backdrop-blur-xl border-b border-white/5 py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="text-xl md:text-2xl font-bold font-display tracking-widest text-white group">
              IRONFIT<span className="text-primary italic transition-all group-hover:text-glow">GYM</span>
            </a>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-white/80 hover:text-primary px-3 py-2 text-sm font-medium transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
              <a href="#contact" className="bg-primary text-white px-6 py-2 rounded font-semibold text-sm hover:bg-accent transition-all shadow-lg hover:shadow-primary/20">
                Join Now
              </a>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-primary transition-colors focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark border-b border-white/10 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-white block px-3 py-4 text-base font-medium hover:bg-primary/10 hover:text-primary rounded-md transition-all"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="w-full mt-4 bg-primary text-white block px-3 py-3 text-center rounded font-bold"
              >
                Join Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const TestimonialCarousel = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      next();
    }, 5000);
    return () => clearInterval(timer);
  }, [index]);

  const next = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0
    })
  };

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="relative h-[400px] md:h-[350px] overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="absolute inset-0 flex items-center justify-center px-4"
          >
            <div className="glass p-8 md:p-16 rounded-[40px] text-center w-full shadow-2xl border border-white/5 relative">
              <div className="absolute top-10 left-10 text-primary opacity-10 transform -translate-x-4 -translate-y-4">
                <Star size={80} fill="currentColor" />
              </div>
              
              <div className="flex justify-center gap-1 text-primary mb-8">
                {Array(TESTIMONIALS[index].rating).fill(0).map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              
              <p className="text-xl md:text-2xl italic text-white/90 mb-10 leading-relaxed font-display">
                "{TESTIMONIALS[index].review}"
              </p>
              
              <div>
                <h5 className="font-bold text-2xl mb-1">{TESTIMONIALS[index].name}</h5>
                <span className="text-primary text-sm font-bold uppercase tracking-[0.3em]">{TESTIMONIALS[index].result}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center items-center gap-8 mt-12">
        <button 
          onClick={prev}
          className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-primary hover:border-primary transition-all group"
        >
          <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
        </button>
        
        <div className="flex gap-3">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              className={`h-2 rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-primary' : 'w-2 bg-white/20'}`}
            />
          ))}
        </div>

        <button 
          onClick={next}
          className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-primary hover:border-primary transition-all group"
        >
          <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

const PaymentGateway = ({ plan, isOpen, onClose }: { plan: any; isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-dark/95 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="glass max-w-md w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl p-8"
      >
        {step === 1 ? (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold font-display uppercase italic tracking-tight">Checkout</h3>
              <button onClick={onClose} className="text-white/30 hover:text-white"><X size={24} /></button>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 mb-8 border border-white/5">
              <span className="text-xs text-white/40 uppercase tracking-widest block mb-1">Selected Plan</span>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-white">{plan.name}</span>
                <span className="text-2xl font-bold text-primary">₹{plan.price}</span>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="space-y-2">
                <label className="text-[10px] text-white/40 uppercase tracking-widest ml-1 font-bold">Card Number</label>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
                  <div className="w-8 h-5 bg-white/10 rounded"></div>
                  <input type="text" placeholder="XXXX XXXX XXXX XXXX" className="bg-transparent outline-none w-full text-white tracking-widest" readOnly value="4242 4242 4242 4242" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-white/40 uppercase tracking-widest ml-1 font-bold">Expiry</label>
                  <input type="text" placeholder="MM/YY" className="bg-white/5 border border-white/10 rounded-xl p-4 outline-none text-white" readOnly value="12/28" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-white/40 uppercase tracking-widest ml-1 font-bold">CVC</label>
                  <input type="password" placeholder="***" className="bg-white/5 border border-white/10 rounded-xl p-4 outline-none text-white tracking-widest" readOnly value="123" />
                </div>
              </div>
            </div>

            <button 
              onClick={handlePay}
              disabled={loading}
              className="w-full bg-primary py-5 rounded-2xl font-bold text-lg hover:bg-accent transition-all flex items-center justify-center gap-3 shadow-xl shadow-primary/20"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Secure Payment <ShieldCheck size={20} /></>
              )}
            </button>
            <p className="text-[10px] text-center text-white/20 mt-4 normal-case tracking-normal">Demo Environment: All payments are simulated.</p>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check size={40} />
            </div>
            <h3 className="text-3xl font-bold mb-4 font-display uppercase tracking-tight">Payment Successful</h3>
            <p className="text-white/60 mb-8 normal-case">Welcome to the elite club. Your membership is now active. We've sent the details to your email.</p>
            <button 
              onClick={onClose}
              className="w-full bg-white/10 py-4 rounded-xl font-bold hover:bg-white/20 transition-all"
            >
              Navigate to Home
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

const SectionHeading = ({ title, subtitle, centered = true }: { title: string; subtitle?: string; centered?: boolean }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-bold font-display uppercase tracking-tight text-white mb-4"
    >
      {title}
      <span className="text-primary">.</span>
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-white/60 text-lg max-w-2xl mx-auto"
      >
        {subtitle}
      </motion.p>
    )}
    <div className={`h-1.5 w-20 bg-primary mt-6 ${centered ? 'mx-auto' : ''}`}></div>
  </div>
);

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1920")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/85 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-dark/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[1px] bg-primary"></div>
              <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs md:text-sm">Unleash Your Inner Athlete</span>
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-display uppercase leading-[0.9] mb-8">
              Transform <br />
              <span className="text-primary text-glow italic">Your Body</span>.
            </h1>
            <p className="text-lg md:text-xl text-white/70 mb-12 max-w-xl leading-relaxed">
              Elite strength training, professional coaching, and a results-driven environment designed to push you beyond your limits.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 mb-20">
              <a href="#pricing" className="bg-primary text-white ml-0 px-10 py-5 rounded-full font-bold text-lg hover:bg-accent hover:scale-105 transition-all flex items-center justify-center gap-2 group shadow-2xl shadow-primary/30">
                Join Now <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#programs" className="bg-white/5 backdrop-blur-md border border-white/10 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 hover:border-white/30 transition-all flex items-center justify-center">
                View Programs
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
          >
            {[
              { val: '500+', lab: 'Members' },
              { val: '10+', lab: 'Trainers' },
              { val: '15+', lab: 'Programs' },
              { val: '24/7', lab: 'Access' },
            ].map((stat, idx) => (
              <div key={idx} className="relative">
                <div className="absolute -left-4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-primary/0 via-primary/50 to-primary/0"></div>
                <span className="text-3xl md:text-4xl font-bold block mb-1 font-display tracking-tight">{stat.val}</span>
                <span className="text-white/40 text-[10px] md:text-xs uppercase font-bold tracking-[0.2em]">{stat.lab}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-3 opacity-30"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll Down</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
      </motion.div>
    </section>
  );
};

const Programs = () => {
  const [selectedProg, setSelectedProg] = useState<any>(null);

  return (
    <section id="programs" className="py-24 bg-dark relative overflow-hidden">
      <div className="bg-gradient-premium absolute inset-0 opacity-50"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading 
          title="Elite Programs" 
          subtitle="Discover specialized training paths engineered to deliver maximum physical and mental evolution."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROGRAMS.map((prog, idx) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl hover:bg-white/10 transition-all group flex flex-col h-full"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <prog.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">{prog.title}</h3>
              <p className="text-white/60 mb-6 flex-grow line-clamp-3">{prog.description}</p>
              
              <ul className="space-y-2 mb-8">
                {prog.benefits.slice(0, 3).map((benefit, bIdx) => (
                  <li key={bIdx} className="flex items-center gap-2 text-sm text-white/50">
                    <Check size={14} className="text-primary" /> {benefit}
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => setSelectedProg(prog)}
                className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all group/btn"
              >
                Learn More <ChevronRight size={18} className="group-hover/btn:translate-x-1" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Program Details Modal */}
      <AnimatePresence>
        {selectedProg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-dark/95 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass max-w-2xl w-full rounded-3xl overflow-hidden relative"
            >
              <button 
                onClick={() => setSelectedProg(null)}
                className="absolute top-6 right-6 text-white/50 hover:text-primary transition-colors p-2"
              >
                <X size={24} />
              </button>
              
              <div className="p-8 md:p-12">
                <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 border border-primary/20">
                  <selectedProg.icon size={40} />
                </div>
                <h3 className="text-4xl font-bold mb-4 font-display uppercase tracking-tight">{selectedProg.title}</h3>
                <p className="text-white/70 text-lg mb-8 leading-relaxed">
                  {selectedProg.description}
                </p>
                
                <div className="space-y-6 mb-10">
                  <h4 className="text-primary font-bold uppercase tracking-widest text-sm">Key Benefits</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedProg.benefits.map((benefit: string, i: number) => (
                      <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/5">
                        <div className="w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                          <Check size={12} />
                        </div>
                        <span className="text-white/80">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-12">
                  {selectedProg.tags.map((tag: string, i: number) => (
                    <span key={i} className="px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-xs font-bold text-primary uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>

                <button 
                  onClick={() => setSelectedProg(null)}
                  className="w-full bg-primary py-5 rounded-2xl font-bold text-lg hover:bg-accent transition-all shadow-xl shadow-primary/20"
                >
                  Close Details
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const BMICalculator = () => {
  const [height, setHeight] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState<string>('');

  const calculate = () => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (h > 0 && w > 0) {
      const val = w / (h * h);
      setBmi(val);
      if (val < 18.5) setCategory('Underweight');
      else if (val < 25) setCategory('Healthy Weight');
      else if (val < 30) setCategory('Overweight');
      else setCategory('Obese');
    }
  };

  return (
    <section className="py-24 bg-card relative">
      <div className="max-w-4xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center glass rounded-3xl overflow-hidden p-8 md:p-12">
          <div>
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-2 block">Track your progress</span>
            <h2 className="text-4xl font-bold font-display uppercase mb-6">BMI Calculator</h2>
            <p className="text-white/60 mb-8">
              Body Mass Index (BMI) is a simple measurement using height and weight to see if you're at a healthy size.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-white/50 block">Height (cm)</label>
                  <input 
                    type="number" 
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="175"
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 outline-none focus:border-primary transition-all font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/50 block">Weight (kg)</label>
                  <input 
                    type="number" 
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="70"
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 outline-none focus:border-primary transition-all font-mono"
                  />
                </div>
              </div>
              <button 
                onClick={calculate}
                className="w-full bg-primary py-4 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-accent transition-all"
              >
                <Calculator size={20} /> Calculate Now
              </button>
            </div>
          </div>

          <div className="bg-dark/50 p-8 rounded-2xl border border-primary/20 flex flex-col items-center justify-center text-center">
            {bmi ? (
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                key={bmi}
              >
                <span className="text-white/50 uppercase text-sm mb-2 block">Your BMI Score</span>
                <span className="text-6xl font-bold text-primary mb-4 block">{bmi.toFixed(1)}</span>
                <div className={`inline-block px-6 py-2 rounded-full font-bold ${
                  category === 'Healthy Weight' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
                }`}>
                  {category}
                </div>
                <p className="mt-6 text-sm text-white/40 leading-relaxed">
                  Note: BMI is a useful guide but doesn't take muscle mass into account. Consult our coaches for a full body fat assessment.
                </p>
              </motion.div>
            ) : (
              <div className="text-white/20">
                <Calculator size={80} className="mx-auto mb-4 opacity-20" />
                <p>Enter your stats to see result</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-dark relative">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 backdrop-blur-sm">
          <div>
            <SectionHeading 
              title="Get Started" 
              subtitle="Ready to join the elite? Book your free trial session today and feel the IRONFIT difference."
              centered={false}
            />
            
            <div className="space-y-8">
              {[
                { icon: MapPin, text: "Sector 14, Power Zone Towers, Mumbai, India" },
                { icon: Phone, text: "+91 98765 43210" },
                { icon: Mail, text: "hello@ironfitgym.com" },
                { icon: Clock, text: "Mon-Sat: 5am - 11pm | Sun: 7am - 9pm" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-6 group">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <item.icon size={22} />
                  </div>
                  <span className="text-white/70 text-lg">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 flex gap-4">
              {[Facebook, Instagram, Twitter].map((Social, idx) => (
                <a key={idx} href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-white/60 hover:bg-primary hover:text-white transition-all">
                  <Social size={20} />
                </a>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-3xl"
          >
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12"
              >
                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-4">
                  <Check size={40} />
                </div>
                <h3 className="text-3xl font-bold">Booking Confirmed!</h3>
                <p className="text-white/60">Thank you! Our head trainer will contact you shortly to schedule your trial.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/50 ml-1">Full Name</label>
                    <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-primary transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/50 ml-1">Phone Number</label>
                    <input required type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-primary transition-all" placeholder="+91 00000 00000" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/50 ml-1">Workout Goal</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-primary transition-all appearance-none cursor-pointer">
                    <option className="bg-dark">Weight Loss</option>
                    <option className="bg-dark">Muscle Gain</option>
                    <option className="bg-dark">General Fitness</option>
                    <option className="bg-dark">Athletic Performance</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/50 ml-1">Message</label>
                  <textarea className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-primary transition-all h-32" placeholder="Tell us about your fitness journey..."></textarea>
                </div>

                <button type="submit" className="w-full bg-primary py-5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-accent transition-all text-lg shadow-xl shadow-primary/20">
                  <Send size={20} /> Book Free Trial
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const TrainerCarousel = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % TRAINERS.length);
  const prev = () => setIndex((prev) => (prev - 1 + TRAINERS.length) % TRAINERS.length);

  return (
    <div className="relative">
      <div className="flex justify-center items-center gap-4 md:gap-8 overflow-hidden px-4">
        <button 
          onClick={prev}
          className="hidden md:flex w-12 h-12 rounded-full glass border-white/10 items-center justify-center text-white/50 hover:text-primary hover:border-primary transition-all z-10"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="flex gap-6 overflow-x-auto md:overflow-hidden snap-x no-scrollbar pb-8">
          {TRAINERS.map((trainer) => (
            <motion.div 
              key={trainer.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="min-w-[280px] md:min-w-[300px] snap-center group relative overflow-hidden rounded-3xl glass border-white/5 hover:border-primary/50 transition-all duration-500"
            >
              <div className="aspect-[3/4] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 relative">
                <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60"></div>
                <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded">
                  {trainer.experience} XP
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{trainer.name}</h3>
                <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] mb-2">{trainer.role}</p>
                <div className="flex justify-center items-center gap-1 text-primary mb-4">
                  <Star size={12} fill="currentColor" />
                  <span className="text-xs font-bold text-white/70">{trainer.rating} / 5.0</span>
                </div>
                <p className="text-white/50 text-xs mb-4 line-clamp-1 italic">Specialist in {trainer.specialization}</p>
                <div className="flex justify-center gap-4 text-white/30 group-hover:text-white/60 transition-colors">
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><Facebook size={16} /></a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><Instagram size={16} /></a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><Twitter size={16} /></a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <button 
          onClick={next}
          className="hidden md:flex w-12 h-12 rounded-full glass border-white/10 items-center justify-center text-white/50 hover:text-primary hover:border-primary transition-all z-10"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

const Pricing = () => {
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  return (
    <section id="pricing" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading 
          title="Membership Plans" 
          subtitle="Choose the tier that aligns with your fitness goals and budget."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRICING_PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: plan.popular ? "0 0 50px rgba(255, 69, 0, 0.6)" : "0 0 50px rgba(255, 255, 255, 0.1)",
                borderColor: plan.popular ? "#ff4500" : "rgba(255, 255, 255, 0.4)"
              }}
              className={`p-10 rounded-3xl border transition-all duration-500 group ${plan.popular ? 'bg-primary/5 border-primary shadow-2xl relative z-10' : 'glass border-white/10'}`}
            >
              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="text-2xl font-bold mb-2 uppercase">{plan.name}</h3>
              <div className="mb-8">
                <span className="text-5xl font-bold text-white">₹{plan.price}</span>
                <span className="text-white/50 ml-2">/{plan.period}</span>
              </div>
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 text-white/70">
                    <Check className="text-primary group-hover:scale-110 transition-transform" size={18} /> {feature}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => setSelectedPlan(plan)}
                className={`w-full py-4 rounded-xl font-bold transition-all ${plan.popular ? 'bg-primary text-white hover:bg-accent' : 'bg-white/10 text-white hover:bg-white/20'}`}
              >
                Choose Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
      <PaymentGateway plan={selectedPlan} isOpen={!!selectedPlan} onClose={() => setSelectedPlan(null)} />
    </section>
  );
};

export default function App() {
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.shiftKey && e.key === 'A') {
        setShowAdmin(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (showAdmin) {
    return (
      <div className="relative">
        <button 
          onClick={() => setShowAdmin(false)}
          className="fixed top-8 right-8 z-[200] bg-primary text-dark p-4 rounded-2xl font-black uppercase italic tracking-tighter hover:scale-110 transition-all flex items-center gap-2 shadow-2xl shadow-primary/20"
        >
          <X size={24} /> Exit Admin View
        </button>
        <AdminDashboard />
      </div>
    );
  }

  return (
    <div className="bg-dark min-h-screen text-white">
      <Navbar />
      
      <main>
        <Hero />

        {/* Banner */}
        <div className="bg-primary py-4 overflow-hidden relative">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="flex whitespace-nowrap gap-12 font-display font-bold text-2xl uppercase italic tracking-widest text-[#000]/30"
          >
            {Array(10).fill("Limited Offer: Join Today & Get 20% Off First Month • Work Hard • Stay Fit • No Pain No Gain • ").map((text, i) => (
              <span key={i}>{text}</span>
            ))}
          </motion.div>
        </div>

        {/* About Section */}
        <section id="about" className="py-24 max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full"></div>
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800" 
              className="relative rounded-3xl z-10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" 
              alt="Gym Interior"
            />
            <div className="absolute bottom-10 -right-8 glass p-6 rounded-2xl z-20 hidden md:block">
              <span className="text-4xl font-bold block">15+</span>
              <span className="text-white/60">Years Experience</span>
            </div>
          </motion.div>
          
          <div>
            <SectionHeading 
              title="About Our Mission" 
              subtitle="More than just a gym, we are a performance facility dedicated to human potential."
              centered={false}
            />
            <p className="text-white/60 mb-8 leading-relaxed text-lg">
              IRONFIT was founded on the principle that elite fitness training should be accessible to everyone who is willing to put in the work. 
              Our science-backed methodology and state-of-the-art facility provide the ultimate environment for physical transformation.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Certified Master Trainers", "Industry Standard Equipment", 
                "Clean & Hygienic Space", "Personalized Nutrition",
                "Female Specialist Coaches", "Flexible Batch Timing"
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-primary/20 text-primary rounded-full flex items-center justify-center">
                    <Check size={14} />
                  </div>
                  <span className="font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Pricing />
        <Programs />
        {/* Trainers */}
        <section id="trainers" className="py-24 bg-card">
          <div className="max-w-7xl mx-auto px-4">
            <SectionHeading 
              title="Our Elite Trainers" 
              subtitle="Guided by some of the most decorated athletes and certified experts in the industry."
            />
            <TrainerCarousel />
          </div>
        </section>

        {/* Results / Transformation */}
        <section className="py-24 bg-dark overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <SectionHeading 
              title="Real Transformations" 
              subtitle="Concrete results from members who trusted the process."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Fat Loss Phase", stat: "18kg Lost", time: "12 Weeks", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=600" },
                { title: "Lean Bulk", stat: "12kg Muscle", time: "6 Months", img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=600" },
                { title: "Strength Prep", stat: "+80kg Lift", time: "16 Weeks", img: "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&q=80&w=600" },
              ].map((item, idx) => (
                <div key={idx} className="relative rounded-3xl overflow-hidden group">
                  <img src={item.img} className="w-full h-80 object-cover opacity-50 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <h4 className="text-xl font-bold">{item.title}</h4>
                    <p className="text-primary font-bold text-2xl">{item.stat}</p>
                    <span className="text-xs text-white/50 uppercase tracking-widest">{item.time} Duration</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <BMICalculator />

        {/* Gallery */}
        <section id="gallery" className="py-24 bg-dark">
          <div className="max-w-7xl mx-auto px-4">
            <SectionHeading 
              title="Facility Tour" 
              subtitle="Step inside Mumbai's most advanced athletic performance center."
            />
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {GALLERY.map((img, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className={`relative overflow-hidden rounded-2xl group cursor-pointer ${idx === 0 ? 'row-span-2 col-span-2 lg:col-span-1' : ''}`}
                >
                  <img src={img.url} className="w-full h-full object-cover aspect-square grayscale group-hover:grayscale-0 scale-100 group-hover:scale-110 transition-all duration-1000 ease-out" alt={img.title} />
                  <div className="absolute inset-0 bg-dark/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 text-center backdrop-blur-[2px]">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      className="flex flex-col items-center"
                    >
                      <span className="text-[10px] text-primary font-bold uppercase tracking-[0.4em] mb-4">IRONFIT Performance</span>
                      <h4 className="text-white font-bold uppercase tracking-[0.1em] text-2xl md:text-3xl mb-4 border-b border-primary/40 pb-3">{img.title}</h4>
                      <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center group-hover:border-primary transition-colors">
                        <Plus size={20} className="text-white/40 group-hover:text-primary" />
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-card relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <SectionHeading 
              title="Client Successes" 
              subtitle="Read how IRONFIT helped these individuals redefine their physical boundaries."
            />
            
            <TestimonialCarousel />
          </div>
        </section>

        {/* Facilities */}
        <section className="py-24 bg-dark">
          <div className="max-w-7xl mx-auto px-4">
            <SectionHeading 
              title="Premium Facilities" 
              subtitle="World-class amenities to support your ultimate workout experience."
            />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-9 gap-4">
              {FACILITIES.map((f, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ scale: 1.15, backgroundColor: "rgba(255, 69, 0, 0.2)" }}
                  className="flex flex-col items-center gap-4 p-8 glass rounded-2xl text-center group cursor-default transition-all duration-500 shadow-xl"
                >
                  <f.icon className="text-primary group-hover:text-white group-hover:scale-125 transition-all duration-500" size={28} />
                  <span className="text-xs font-bold uppercase tracking-widest text-white/70 transition-colors group-hover:text-white">{f.title}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Schedule */}
        <section className="py-24 bg-card">
          <div className="max-w-6xl mx-auto px-4">
            <SectionHeading title="Workouts Schedule" subtitle="Flexible batches to fit around your busy lifestyle." />
            <div className="overflow-x-auto rounded-3xl border border-white/10 shadow-2xl">
              <table className="w-full border-collapse bg-dark/50 text-left min-w-[900px]">
                <thead className="bg-primary/20">
                  <tr>
                    <th className="p-6 font-bold uppercase tracking-widest text-xs border-r border-white/10">Day / Period</th>
                    <th className="p-6 font-bold uppercase tracking-widest text-xs">Morning Batch</th>
                    <th className="p-6 font-bold uppercase tracking-widest text-xs">Afternoon Batch</th>
                    <th className="p-6 font-bold uppercase tracking-widest text-xs">Evening Batch</th>
                    <th className="p-6 font-bold uppercase tracking-widest text-xs">Ladies Special</th>
                    <th className="p-6 font-bold uppercase tracking-widest text-xs">PT Slots</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    { day: "Monday - Friday", morning: "05:00 - 10:00", afternoon: "11:00 - 16:00", evening: "17:00 - 23:00", ladies: "10:30 - 12:30", pt: "Flexible Slots" },
                    { day: "Saturday", morning: "07:00 - 11:00", afternoon: "12:00 - 16:00", evening: "17:00 - 21:00", ladies: "Noon Exclusive", pt: "Pre-booked" },
                    { day: "Sunday", morning: "08:00 - 12:00", afternoon: "Elite Practice Only", evening: "17:00 - 20:00", ladies: "Closed", pt: "Closed" },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                      <td className="p-6 font-bold text-white group-hover:text-primary transition-colors border-r border-white/10">{row.day}</td>
                      <td className="p-6 text-white/50 group-hover:text-white/80 transition-colors">{row.morning}</td>
                      <td className="p-6 text-white/50 group-hover:text-white/80 transition-colors">{row.afternoon}</td>
                      <td className="p-6 text-white/50 group-hover:text-white/80 transition-colors">{row.evening}</td>
                      <td className="p-6 text-white/50 group-hover:text-white/80 transition-colors italic">{row.ladies}</td>
                      <td className="p-6 text-primary font-bold text-xs uppercase tracking-tighter decoration-primary/30 underline underline-offset-4">{row.pt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-center text-white/30 text-xs italic">* Timings and batches are subject to seasonal changes and coach availability.</p>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 bg-dark">
          <div className="max-w-3xl mx-auto px-4">
            <SectionHeading title="Frequently Asked Questions" />
            <div className="space-y-4">
              {FAQS.map((faq, i) => (
                <details key={i} className="group glass rounded-2xl outline-none">
                  <summary className="flex justify-between items-center p-6 cursor-pointer list-none">
                    <span className="text-lg font-bold text-white/80 group-open:text-primary transition-colors">{faq.question}</span>
                    <Plus className="group-open:rotate-45 transition-transform text-white/30 group-open:text-primary" />
                  </summary>
                  <div className="px-6 pb-6 text-white/60 leading-relaxed border-t border-white/5 pt-4">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <ContactForm />
      </main>

      {/* Footer */}
      <footer className="bg-dark/80 pt-24 pb-12 border-t border-white/10 uppercase tracking-wider relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full -mr-48 -mt-48"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <span className="text-3xl font-bold font-display tracking-widest">
                IRONFIT<span className="text-primary italic">GYM</span>
              </span>
              <p className="text-white/40 text-sm normal-case leading-relaxed">
                The ultimate destination for elite performance training. We provide the tools, the coaching, and the community to help you reach the intersection of strength and aesthetics.
              </p>
              <div className="flex gap-4">
                {[Facebook, Instagram, Twitter].map((Social, i) => (
                  <a key={i} href="#" className="text-white/40 hover:text-primary transition-colors"><Social size={20} /></a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-8 text-sm">Quick Links</h4>
              <ul className="space-y-4 text-xs">
                <li><a href="#" className="text-white/40 hover:text-primary transition-colors">Home Base</a></li>
                <li><a href="#about" className="text-white/40 hover:text-primary transition-colors">Our Story</a></li>
                <li><a href="#programs" className="text-white/40 hover:text-primary transition-colors">Training Paths</a></li>
                <li><a href="#pricing" className="text-white/40 hover:text-primary transition-colors">Membership Types</a></li>
                <li><a href="#gallery" className="text-white/40 hover:text-primary transition-colors">Facility Tour</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 text-sm">Support</h4>
              <ul className="space-y-4 text-xs">
                <li><a href="#" className="text-white/40 hover:text-primary transition-colors">Personal Training</a></li>
                <li><a href="#" className="text-white/40 hover:text-primary transition-colors">Diet Consultations</a></li>
                <li><a href="#" className="text-white/40 hover:text-primary transition-colors">Career Opportunities</a></li>
                <li><a href="#" className="text-white/40 hover:text-primary transition-colors">Locker Policy</a></li>
                <li><a href="#" className="text-white/40 hover:text-primary transition-colors">Privacy Hub</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 text-sm">Newsletter</h4>
              <p className="text-white/40 text-[10px] normal-case mb-6">Get training tips and exclusive offers delivered to your inbox.</p>
              <div className="flex">
                <input type="email" placeholder="Email" className="bg-white/5 border-white/10 border p-3 text-xs w-full outline-none focus:border-primary" />
                <button className="bg-primary p-3"><ChevronRight size={20} /></button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 text-center">
            <p className="text-white/20 text-[10px] flex items-center justify-center gap-1">
              &copy; {new Date().getFullYear()} IRONFIT GYM PERFORMANCE FACILITY. ALL RIGHTS RESERVED. 
              <span className="hidden sm:inline">|</span> 
              <a href="#" className="hover:text-primary"> TERMS OF TRAINING</a>
            </p>
          </div>
        </div>
      </footer>

      <AIAssistant />
      <div className="fixed bottom-4 left-4 z-[101]">
         <p className="text-[8px] uppercase tracking-widest text-white/10 hover:text-white/30 cursor-help transition-colors select-none">
           IRONFIT Elite System v1.2 | [Alt+Shift+A]
         </p>
      </div>
    </div>
  );
}
