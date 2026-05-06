/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Dumbbell, Users, Target, Zap, Waves, Flame, Heart, Timer, ShieldCheck, MapPin, Phone, Mail, Instagram, Facebook, Twitter, Award, Clock, Star } from 'lucide-react';

export const PROGRAMS = [
  {
    id: 1,
    title: "Strength Training",
    description: "Build foundational power and muscle density with elite techniques.",
    icon: Dumbbell,
    benefits: ["Muscle Hypertrophy", "Increased Metabolism", "Bone Density"],
    tags: ["Bulking", "Powerlifting"]
  },
  {
    id: 2,
    title: "Weight Loss",
    description: "Shed stubborn fat through high-intensity metabolic conditioning.",
    icon: Flame,
    benefits: ["Caloric Deficit", "Cardiovascular Health", "Endurance"],
    tags: ["Fat Burn", "HIIT"]
  },
  {
    id: 3,
    title: "Personal Training",
    description: "One-on-one coaching tailored specifically to your unique bio-metrics.",
    icon: Users,
    benefits: ["Customized Plans", "Correct Form", "Rapid Progress"],
    tags: ["1:1 Coaching", "Elite"]
  },
  {
    id: 4,
    title: "CrossFit",
    description: "Functional movements performed at high intensity for total fitness.",
    icon: Zap,
    benefits: ["Versatility", "Agility", "Community Spirit"],
    tags: ["Athleticism", "Functional"]
  },
  {
    id: 5,
    title: "Yoga & Flexibility",
    description: "Enhance mobility, reduce stress, and improve recovery efficiency.",
    icon: Waves,
    benefits: ["Core Stability", "Mental Clarity", "Injury Prevention"],
    tags: ["Mobility", "Mindfulness"]
  },
  {
    id: 6,
    title: "Bodybuilding",
    description: "Hyper-focused isolation training for aesthetic symmetry and peak form.",
    icon: Target,
    benefits: ["Muscle Definition", "Stage Prep", "Symmetry"],
    tags: ["Sculpting", "Volume"]
  },
  {
    id: 7,
    title: "Cardio Training",
    description: "Optimize your heart health and stamina with modern machines.",
    icon: Heart,
    benefits: ["Heart Health", "Endurance", "Stamina"],
    tags: ["V2 Max", "Pacing"]
  },
  {
    id: 8,
    title: "Zumba / Group Classes",
    description: "Dynamic group workouts that make fitness fun and social.",
    icon: Timer,
    benefits: ["Coordination", "Stress Relief", "Group Energy"],
    tags: ["Dance", "Social"]
  }
];

export const PRICING_PLANS = [
  {
    id: "basic",
    name: "Basic Plan",
    price: 999,
    period: "month",
    features: ["Gym access", "Standard equipment", "Locker access", "General trainer support", "Mobile tracking app"],
    popular: false
  },
  {
    id: "pro",
    name: "Pro Plan",
    price: 1999,
    period: "month",
    features: ["Gym access", "Full equipment suite", "Diet consultation", "Body assessment", "Group classes", "Monthly progress report"],
    popular: true
  },
  {
    id: "elite",
    name: "Elite Plan",
    price: 3499,
    period: "month",
    features: ["All access pass", "Personal training (4/mo)", "Priority support", "Locker & Shower", "Nutritional plan", "Recovery zone access"],
    popular: false
  }
];

export const TRAINERS = [
  {
    id: 1,
    name: "Alex 'The Titan' Stone",
    role: "Head Strength Coach",
    experience: "12+ Years",
    specialization: "Powerlifting & Hypertrophy",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 2,
    name: "Sarah 'Venom' Jenkins",
    role: "HIIT Specialist",
    experience: "8+ Years",
    specialization: "Functional movement & Fat loss",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 3,
    name: "Mark 'Shadow' Davies",
    role: "Elite MMA Coach",
    experience: "10+ Years",
    specialization: "Combat Sports & Conditioning",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 4,
    name: "Elena 'Flow' Petrov",
    role: "Yoga & Pilates Lead",
    experience: "7+ Years",
    specialization: "Flexibility & Core Strength",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1518611012118-296072bb5604?auto=format&fit=crop&q=80&w=400"
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Rahul Sharma",
    review: "The atmosphere at IRONFIT is electric. I lost 15kg in 6 months using their weight loss program and personal coaching.",
    result: "15kg Fat Loss",
    rating: 5
  },
  {
    id: 2,
    name: "Anita Verma",
    review: "Best gym for ladies. The trainers are very respectful and knowledgeable. The separate training support is a big plus.",
    result: "Posture Correction",
    rating: 5
  },
  {
    id: 3,
    name: "Vikram Malhotra",
    review: "I've been to many gyms, but the equipment here is world-class. My strength levels have doubled since I joined.",
    result: "Deadlift 200kg Achievement",
    rating: 5
  },
  {
    id: 4,
    name: "Priya Singh",
    review: "Excellent Zumba classes! It doesn't feel like a workout because it's so much fun. Great community vibe.",
    result: "Improved Stamina",
    rating: 4
  },
  {
    id: 5,
    name: "Siddharth Goel",
    review: "The Elite plan is worth every penny. Personal training 4 times a month keeps me accountable and my form perfect.",
    result: "12kg Muscle Gained",
    rating: 5
  },
  {
    id: 6,
    name: "Meera Iyer",
    review: "Cleanest gym I've ever been to. The steam room after a heavy session is pure bliss. Highly recommended!",
    result: "General Wellness",
    rating: 5
  }
];

export const FACILITIES = [
  { title: "AC Workout Area", icon: Waves },
  { title: "Locker Room", icon: ShieldCheck },
  { title: "Personal Lockers", icon: ShieldCheck },
  { title: "Steam Room", icon: Waves },
  { title: "Premium Parking", icon: MapPin },
  { title: "Drinking Water", icon: Waves },
  { title: "CCTV Security", icon: ShieldCheck },
  { title: "Fitness Assessment", icon: Target },
  { title: "Diet Consultation", icon: Award }
];

export const FAQS = [
  {
    question: "What is the joining fee?",
    answer: "Our joining fee is a one-time nominal amount of ₹1000, which covers your registration and gym orientation session."
  },
  {
    question: "Do you offer personal training?",
    answer: "Yes, we have certified personal trainers available for 1:1 sessions. You can choose from our Pro or Elite plans or book individual slots."
  },
  {
    question: "Is there a ladies special batch?",
    answer: "We offer dedicated slots and support for female members, though our gym operates as a co-ed facility with 24/7 security."
  },
  {
    question: "Do you provide diet plans?",
    answer: "Calculated diet plans are included in our Pro and Elite membership tiers, curated by our in-house nutritionist."
  },
  {
    question: "Can I take a free trial?",
    answer: "Absolutely! We offer a complimentary 1-day pass for everyone to experience our facilities before committing."
  },
  {
    question: "What are the gym timings?",
    answer: "We are open from 5:00 AM to 11:00 PM on weekdays and 7:00 AM to 9:00 PM on weekends."
  }
];

export const GALLERY = [
  { url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=600", title: "Cardio Zone" },
  { url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600", title: "Weight Section" },
  { url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=600", title: "Workout Area" },
  { url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=600", title: "Group Class" },
  { url: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=600", title: "Trainer Session" },
  { url: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=600", title: "Transformation Wall" }
];
