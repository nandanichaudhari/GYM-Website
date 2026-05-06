import React, { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, query, onSnapshot, orderBy, Timestamp } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  Search, 
  Filter, 
  Download, 
  LayoutDashboard, 
  MessageSquare,
  Clock,
  CheckCircle2,
  AlertCircle,
  X,
  Target
} from 'lucide-react';

interface GymBooking {
  id: string;
  name: string;
  phone: string;
  email?: string;
  goal: string;
  preferredTime: string;
  program?: string;
  source: string;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
  createdAt: Timestamp;
}

interface GymLead {
  id: string;
  name?: string;
  phone?: string;
  interest?: string;
  goal?: string;
  chatSummary?: string;
  createdAt: Timestamp;
}

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<'bookings' | 'leads'>('bookings');
  const [bookings, setBookings] = useState<GymBooking[]>([]);
  const [leads, setLeads] = useState<GymLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    const qBookings = query(collection(db, "gym_bookings"), orderBy("createdAt", "desc"));
    const unsubBookings = onSnapshot(qBookings, (snapshot) => {
      setBookings(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GymBooking)));
      setLoading(false);
    });

    const qLeads = query(collection(db, "gym_leads"), orderBy("createdAt", "desc"));
    const unsubLeads = onSnapshot(qLeads, (snapshot) => {
      setLeads(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GymLead)));
    });

    return () => {
      unsubBookings();
      unsubLeads();
    };
  }, []);

  const stats = {
    totalBookings: bookings.length,
    newLeads: leads.length,
    pending: bookings.filter(b => b.status === 'Pending').length,
    confirmed: bookings.filter(b => b.status === 'Confirmed').length
  };

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = 
      b.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      b.phone.includes(searchTerm) ||
      (b.goal && b.goal.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = filterStatus === 'all' || b.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-dark text-white p-4 md:p-8 pt-24 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black uppercase italic tracking-tighter flex items-center gap-3">
              <LayoutDashboard className="text-primary" size={36} />
              Elite<span className="text-primary">Admin</span>
            </h1>
            <p className="text-white/40 uppercase tracking-[0.2em] text-[10px] mt-1 font-bold">IRONFIT Performance Control Center</p>
          </div>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all font-bold text-sm">
              <Download size={18} /> Export CSV
            </button>
            <div className="h-12 w-[1px] bg-white/10 hidden md:block"></div>
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl px-4 py-2">
              <div className="text-right">
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Admin User</p>
                <p className="text-xs font-bold">nandani.c</p>
              </div>
              <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary border border-primary/20 font-black">NC</div>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total Bookings', value: stats.totalBookings, icon: Calendar, color: 'text-blue-400' },
            { label: 'AI Chat Leads', value: stats.newLeads, icon: MessageSquare, color: 'text-primary' },
            { label: 'Confirmed', value: stats.confirmed, icon: CheckCircle2, color: 'text-green-400' },
            { label: 'Pending Action', value: stats.pending, icon: AlertCircle, color: 'text-yellow-400' }
          ].map((stat, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="glass p-6 rounded-3xl border border-white/5 relative overflow-hidden group"
            >
              <div className={`absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-700 ${stat.color}`}>
                <stat.icon size={100} />
              </div>
              <p className="text-[10px] text-white/40 uppercase font-black tracking-widest mb-1">{stat.label}</p>
              <h4 className="text-3xl font-black font-display">{stat.value}</h4>
              <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-green-400 uppercase tracking-widest">
                <TrendingUp size={12} /> +12% this week
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tabs & Search */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div className="flex p-1 bg-white/5 border border-white/10 rounded-2xl">
            <button 
              onClick={() => setActiveTab('bookings')}
              className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'bookings' ? 'bg-primary text-dark' : 'text-white/60 hover:text-white'}`}
            >
              Bookings
            </button>
            <button 
              onClick={() => setActiveTab('leads')}
              className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'leads' ? 'bg-primary text-dark' : 'text-white/60 hover:text-white'}`}
            >
              Leads
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative flex-1 sm:min-w-[300px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input 
                type="text" 
                placeholder="Search name, goal, phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 outline-none focus:border-primary transition-all text-sm"
              />
            </div>
            {activeTab === 'bookings' && (
              <div className="flex gap-2 bg-white/5 border border-white/10 rounded-2xl p-1">
                {['all', 'Confirmed', 'Pending'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filterStatus === status ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/60'}`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Table View */}
        <div className="glass rounded-[40px] border border-white/5 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 bg-white/5">
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest text-primary">Member / Lead</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest text-primary">Contact</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest text-primary">Goal / Interest</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest text-primary">{activeTab === 'bookings' ? 'Status' : 'Captured At'}</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest text-primary">Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {activeTab === 'bookings' ? (
                  filteredBookings.length > 0 ? filteredBookings.map((b) => (
                    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={b.id} className="hover:bg-white/5 transition-all group">
                      <td className="p-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-xs uppercase italic tracking-tighter">
                            {b.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-sm">{b.name}</p>
                            <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold font-mono">ID: {b.id.slice(-6)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-6">
                        <p className="text-sm font-mono text-white/70">{b.phone}</p>
                        <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest mt-0.5">{b.email || 'No Email'}</p>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center gap-2">
                          <Target size={14} className="text-primary" />
                          <span className="text-sm font-bold italic group-hover:text-primary transition-colors">{b.goal}</span>
                        </div>
                        <p className="text-[10px] text-white/40 uppercase tracking-widest ml-5 mt-1">{b.preferredTime}</p>
                      </td>
                      <td className="p-6">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          b.status === 'Confirmed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="p-6 font-bold text-[10px] uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">
                        {b.source}
                      </td>
                    </motion.tr>
                  )) : (
                    <tr><td colSpan={5} className="p-20 text-center text-white/20 uppercase font-black tracking-[0.5em] italic">No Bookings Found</td></tr>
                  )
                ) : (
                  leads.length > 0 ? leads.map((l) => (
                    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={l.id} className="hover:bg-white/5 transition-all group">
                      <td className="p-6">
                        <p className="font-bold text-sm tracking-tight">{l.name || 'Anonymous User'}</p>
                      </td>
                      <td className="p-6">
                        <p className="text-sm font-mono text-primary font-bold">{l.phone || '-'}</p>
                      </td>
                      <td className="p-6 max-w-xs">
                        <p className="text-sm text-white/70 line-clamp-2 italic">"{l.chatSummary || l.goal || l.interest || 'Inquiry about programs'}"</p>
                      </td>
                      <td className="p-6 whitespace-nowrap">
                        <div className="flex items-center gap-2 text-white/40">
                          <Clock size={12} />
                          <span className="text-xs font-mono">{l.createdAt?.toDate ? l.createdAt.toDate().toLocaleString() : 'Just now'}</span>
                        </div>
                      </td>
                      <td className="p-6 font-bold text-[10px] uppercase tracking-widest text-primary">
                        AI Assistant
                      </td>
                    </motion.tr>
                  )) : (
                    <tr><td colSpan={5} className="p-20 text-center text-white/20 uppercase font-black tracking-[0.5em] italic">No AI Leads Captured</td></tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
