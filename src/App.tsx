import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Target, 
  Zap, 
  Users, 
  TrendingUp, 
  Camera, 
  Coffee, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  Instagram, 
  BarChart3, 
  Rocket,
  ChevronRight,
  Sparkles,
  Flame,
  Globe,
  MapPin
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const SectionTitle = ({ children, subtitle, className }: { children: React.ReactNode, subtitle?: string, className?: string }) => (
  <div className={cn("mb-8 md:mb-12 text-center px-4", className)}>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-3 md:mt-4 text-gray-400 text-base md:text-lg max-w-2xl mx-auto"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const Card = ({ children, className, delay = 0, ...props }: { children: React.ReactNode, className?: string, delay?: number, [key: string]: any }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className={cn(
      "bg-white/5 backdrop-blur-lg border border-white/10 p-6 md:p-8 rounded-2xl md:rounded-3xl hover:border-white/20 transition-colors group",
      className
    )}
    {...props}
  >
    {children}
  </motion.div>
);

const Stat = ({ label, value, icon: Icon, color }: { label: string, value: string, icon: any, color: string }) => (
  <div className="flex flex-col items-center text-center p-4 md:p-6 bg-white/5 rounded-2xl border border-white/5">
    <div className={cn("p-2 md:p-3 rounded-xl mb-3 md:mb-4", color)}>
      <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
    </div>
    <div className="text-2xl md:text-3xl font-bold text-white mb-1 tracking-tight">{value}</div>
    <div className="text-[10px] md:text-sm text-gray-400 uppercase tracking-widest font-medium">{label}</div>
  </div>
);

// --- Main App ---

export default function App() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.05], [1, 0.95]);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] right-[5%] w-[20%] h-[20%] bg-blue-500/5 blur-[100px] rounded-full" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 py-20 overflow-hidden">
        <motion.div 
          style={{ opacity, scale }}
          className="relative z-10 text-center max-w-5xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/5 border border-white/10 mb-6 md:mb-8 backdrop-blur-md"
          >
            <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-indigo-400" />
            <span className="text-[10px] md:text-sm font-medium tracking-wider text-indigo-200 uppercase">Influrunner Presents</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] mb-6 md:mb-8"
          >
            UKIYO <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/20">DOMINATION</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed px-4"
          >
            23–24 May | Ahmedabad. <br />
            Turning an event into a city-wide attention takeover.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
          >
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform flex items-center justify-center gap-2 group">
              Explore the Plan
            </button>
            <div className="flex items-center gap-2 text-gray-400 font-medium px-6 py-4">
              <MapPin className="w-5 h-5" />
              Ahmedabad
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        
      </section>

      {/* Executive Summary */}
      <section className="py-16 md:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <SectionTitle subtitle="Ukiyo is not just another event. It's a movement.">
          Executive Summary
        </SectionTitle>
        
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <Card className="flex flex-col justify-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 leading-tight">
              The Mission: <br />
              <span className="text-indigo-400">Total Audience Domination</span>
            </h3>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
              This campaign is designed to turn Ukiyo into Ahmedabad’s most talked-about weekend experience. We combine high-volume content, influencer social proof, and strategic offline placements.
            </p>
            <div className="flex items-center gap-3 md:gap-4 p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
              <div className="p-2 md:p-3 bg-indigo-500 rounded-xl shrink-0">
                <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <p className="text-sm md:text-base font-medium text-indigo-200">Focus: Real footfall, real crowd, real impact.</p>
            </div>
          </Card>
          
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <Stat icon={Camera} value="900+" label="Assets" color="bg-blue-500" />
            <Stat icon={Users} value="40" label="Influencers" color="bg-purple-500" />
            <Stat icon={Coffee} value="14" label="Cafes" color="bg-orange-500" />
            <Stat icon={Zap} value="18" label="Daily Posts" color="bg-yellow-500" />
          </div>
        </div>
      </section>

      {/* Core Strategy Framework */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Three integrated systems working in perfect harmony.">
            Core Strategy Framework
          </SectionTitle>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                title: "Audience Acquisition",
                desc: "Mass content distribution and influencer network amplification to reach maximum relevant audience.",
                icon: Target,
                color: "text-blue-400",
                bg: "bg-blue-400/10"
              },
              {
                title: "FOMO Creation Engine",
                desc: "High-frequency visibility and social proof to make the audience feel: 'Everyone is going — I can't miss this'.",
                icon: Flame,
                color: "text-orange-400",
                bg: "bg-orange-400/10"
              },
              {
                title: "Footfall Conversion",
                desc: "CTA-driven content, giveaways, and real-time urgency pushes to convert interest into attendance.",
                icon: Zap,
                color: "text-yellow-400",
                bg: "bg-yellow-400/10"
              }
            ].map((item, i) => (
              <Card key={i} delay={i * 0.1} className="relative overflow-hidden">
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6", item.bg)}>
                  <item.icon className={cn("w-7 h-7", item.color)} />
                </div>
                <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Content Domination */}
      <section className="py-16 md:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <SectionTitle className="text-left mb-6 md:mb-8" subtitle="A relentless stream of high-quality content across all platforms.">
              Content Domination
            </SectionTitle>
            
            <div className="space-y-4 md:space-y-6">
              {[
                "Stall Booking & Sponsor Acquisition",
                "Event Awareness & Pre-Event Hype",
                "Live Coverage & Post-Event Recall",
                "Stall Brand & Artist Reveals",
                "Pass Giveaway Campaigns"
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 md:gap-4 group"
                >
                  <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-indigo-500 group-hover:scale-150 transition-transform" />
                  <span className="text-base md:text-lg text-gray-300 group-hover:text-white transition-colors">{item}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 md:mt-12 p-6 md:p-8 bg-indigo-500/10 rounded-2xl md:rounded-3xl border border-indigo-500/20">
              <div className="flex items-end gap-3 md:gap-4 mb-3 md:mb-4">
                <span className="text-5xl md:text-6xl font-black text-indigo-400">18</span>
                <span className="text-lg md:text-xl font-bold text-indigo-200 mb-1.5 md:mb-2">Posts / Day</span>
              </div>
              <p className="text-sm md:text-base text-indigo-200/60">Multi-format distribution across Instagram Stories, Reels, and Feed.</p>
            </div>
          </div>

          <div className="relative mt-8 lg:mt-0">
             <div className="absolute inset-0 bg-indigo-500/20 blur-[60px] md:blur-[80px] rounded-full" />
             <div className="grid grid-cols-2 gap-3 md:gap-4 relative z-10">
                <div className="space-y-3 md:space-y-4 pt-8 md:pt-12">
                  <div className="aspect-[3/4] bg-white/5 rounded-xl md:rounded-2xl border border-white/10 overflow-hidden relative group">
                    <img src="https://img.freepik.com/premium-vector/rock-music-event-flyer_1112146-605.jpg?semt=ais_hybrid&w=740&q=80" alt="Content" className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-3 md:p-4">
                      <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">Artist Reveal</span>
                    </div>
                  </div>
                  <div className="aspect-square bg-white/5 rounded-xl md:rounded-2xl border border-white/10 overflow-hidden relative group">
                    <img src="https://dynamic.brandcrowd.com/template/preview/design/dcdbc367-df56-413d-91b5-e07c81601c75/0b6b31c2-1b3c-4972-b7d8-59f79a4b4ba3?v=4&designTemplateVersion=1&logoTemplateVersion=5&size=design-preview-standalone-1x" alt="Content" className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-3 md:p-4">
                      <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">BTS Prep</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3 md:space-y-4">
                  <div className="aspect-square bg-white/5 rounded-xl md:rounded-2xl border border-white/10 overflow-hidden relative group">
                    <img src="https://i.pinimg.com/736x/1b/ba/fa/1bbafa291fd07fd344bfda706e851602.jpg" alt="Content" className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-3 md:p-4">
                      <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">Stall Booking</span>
                    </div>
                  </div>
                  <div className="aspect-[3/4] bg-white/5 rounded-xl md:rounded-2xl border border-white/10 overflow-hidden relative group">
                    <img src="https://img.freepik.com/free-psd/giveaway-poster-template-design_23-2149395170.jpg" alt="Content" className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-3 md:p-4">
                      <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">Giveaway</span>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Influencer Strategy */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-indigo-600/5">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="40 influencers across 3 tiers to drive awareness, consideration, and conversion.">
            Influencer Marketing Strategy
          </SectionTitle>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                tier: "Micro",
                count: "20+",
                focus: "Strong local engagement & relatability.",
                role: "Community Reach"
              },
              {
                tier: "Mid-Tier",
                count: "15+",
                focus: "Balanced reach + trust in lifestyle segments.",
                role: "Social Proof"
              },
              {
                tier: "Macro",
                count: "5+",
                focus: "Mass visibility & premium positioning.",
                role: "Mass Awareness"
              }
            ].map((item, i) => (
              <Card key={i} delay={i * 0.1} className="text-center">
                <div className="text-indigo-400 font-bold tracking-widest uppercase mb-2">{item.tier}</div>
                <div className="text-5xl font-black mb-4">{item.count}</div>
                <div className="h-[1px] w-12 bg-white/20 mx-auto mb-6" />
                <p className="text-gray-400 mb-6">{item.focus}</p>
                <div className="inline-block px-4 py-1 rounded-full bg-white/5 text-xs font-bold border border-white/10">
                  {item.role}
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Food", "FMCG", "Lifestyle", "Nightlife"].map((industry, i) => (
              <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/5 text-center font-bold tracking-tight">
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offline Domination */}
      <section className="py-16 md:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative aspect-video rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-indigo-500/10">
              <img src="https://b.zmtcdn.com/data/pictures/1/20587341/5d84c3e3807eede7f82f28dfb5adc073_featured_v2.jpg" alt="Cafe Domination" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-6 md:p-8">
                  <Coffee className="w-12 h-12 md:w-16 md:h-16 text-white mx-auto mb-3 md:mb-4 opacity-50" />
                  <h4 className="text-2xl md:text-3xl font-bold">14 Premium Cafes</h4>
                  <p className="text-sm md:text-base text-gray-300">Weekend Activation Strategy</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <SectionTitle className="text-left mb-6 md:mb-8" subtitle="Capturing the premium 'cream' audience where they spend their weekends.">
              Offline Audience Acquisition
            </SectionTitle>
            
            <div className="space-y-6 md:space-y-8">
              <div className="flex gap-4 md:gap-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-orange-500/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 md:w-6 md:h-6 text-orange-400" />
                </div>
                <div>
                  <h5 className="text-lg md:text-xl font-bold mb-1 md:mb-2">Strategic Placements</h5>
                  <p className="text-sm md:text-base text-gray-400">Standee placements in high-footfall, youth-heavy premium cafes across Ahmedabad.</p>
                </div>
              </div>
              
              <div className="flex gap-4 md:gap-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-green-500/20 flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5 md:w-6 md:h-6 text-green-400" />
                </div>
                <div>
                  <h5 className="text-lg md:text-xl font-bold mb-1 md:mb-2">QR Conversion</h5>
                  <p className="text-sm md:text-base text-gray-400">Integrated QR codes for instant event link access and pass booking tracking.</p>
                </div>
              </div>

              <div className="flex gap-4 md:gap-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-indigo-500/20 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 md:w-6 md:h-6 text-indigo-400" />
                </div>
                <div>
                  <h5 className="text-lg md:text-xl font-bold mb-1 md:mb-2">Weekend Targeting</h5>
                  <p className="text-sm md:text-base text-gray-400">Every Saturday & Sunday → New Cafe Targeting to maximize unique reach.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Execution Phases */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="A structured 5-phase approach to ensure maximum impact.">
            Execution Phases
          </SectionTitle>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2" />
            
            {[
              {
                phase: "Phase 1",
                title: "Pre-Event Build-Up",
                desc: "Awareness + stall booking + sponsor push. Influencer seeding and content ramp-up.",
                align: "left"
              },
              {
                phase: "Phase 2",
                title: "Hype Acceleration",
                desc: "Viral reels + giveaway campaigns. Artist + brand reveals. Paid amplification.",
                align: "right"
              },
              {
                phase: "Phase 3",
                title: "Conversion Push",
                desc: "“Don't miss this” messaging. Group targeting content. Urgency-based creatives.",
                align: "left"
              },
              {
                phase: "Phase 4",
                title: "Live Event Execution",
                desc: "Real-time content. Influencer on-ground coverage. Crowd amplification.",
                align: "right"
              },
              {
                phase: "Phase 5",
                title: "Post Event Recall",
                desc: "Highlights, social proof, and long-term brand positioning.",
                align: "left"
              }
            ].map((item, i) => (
              <div key={i} className={cn(
                "relative flex flex-col md:flex-row items-start md:items-center mb-12 md:mb-16",
                item.align === "right" ? "md:flex-row-reverse" : ""
              )}>
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 md:w-4 md:h-4 rounded-full bg-indigo-500 border-2 md:border-4 border-[#050505] z-10" />
                <div className={cn(
                  "w-full md:w-1/2 pl-10 md:px-8",
                  item.align === "right" ? "md:text-left" : "md:text-right"
                )}>
                  <div className="text-indigo-400 font-bold text-sm md:text-base mb-1 md:mb-2">{item.phase}</div>
                  <h4 className="text-xl md:text-2xl font-bold mb-2 md:mb-4">{item.title}</h4>
                  <p className="text-sm md:text-base text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
                <div className="w-full md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment & Milestones */}
      <section className="py-16 md:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <SectionTitle subtitle="Transparent milestone-based investment structure.">
          Investment Overview
        </SectionTitle>

        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          <div className="lg:col-span-1">
            <Card className="h-full bg-indigo-600 border-none flex flex-col justify-center text-center p-8 md:p-10">
              <h4 className="text-indigo-200 font-bold uppercase tracking-widest text-[10px] md:text-sm mb-2 md:mb-4">Total Campaign Cost</h4>
              <div className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-2">₹7,60,000</div>
              <p className="text-xs md:text-base text-indigo-100/60">All-inclusive audience domination plan.</p>
            </Card>
          </div>

          <div className="lg:col-span-2">
            {/* Desktop Table View */}
            <div className="hidden md:block bg-white/5 rounded-3xl border border-white/10 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5">
                    <th className="p-6 font-bold text-gray-300">Milestone</th>
                    <th className="p-6 font-bold text-gray-300 text-center">Payment %</th>
                    <th className="p-6 font-bold text-gray-300">Date</th>
                    <th className="p-6 font-bold text-gray-300 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    { m: "Milestone 1", p: "30%", d: "9 April 2026", a: "2,28,000" },
                    { m: "Milestone 2", p: "10%", d: "23 April 2026", a: "76,000" },
                    { m: "Milestone 3", p: "10%", d: "2 May 2026", a: "76,000" },
                    { m: "Milestone 4", p: "20%", d: "12 May 2026", a: "1,52,000" },
                    { m: "Milestone 5", p: "15%", d: "20 May 2026", a: "1,14,000" },
                    { m: "Milestone 6", p: "15%", d: "26 May 2026", a: "1,14,000" }
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-6 font-medium">{row.m}</td>
                      <td className="p-6 text-gray-400 text-center">{row.p}</td>
                      <td className="p-6 text-gray-400">{row.d}</td>
                      <td className="p-6 font-bold text-indigo-400 text-right">₹{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile List View */}
            <div className="md:hidden space-y-4">
              {[
                { m: "Milestone 1", p: "30%", d: "9 April 2026", a: "2,28,000" },
                { m: "Milestone 2", p: "10%", d: "23 April 2026", a: "76,000" },
                { m: "Milestone 3", p: "10%", d: "2 May 2026", a: "76,000" },
                { m: "Milestone 4", p: "20%", d: "12 May 2026", a: "1,52,000" },
                { m: "Milestone 5", p: "15%", d: "20 May 2026", a: "1,14,000" },
                { m: "Milestone 6", p: "15%", d: "26 May 2026", a: "1,14,000" }
              ].map((row, i) => (
                <div key={i} className="bg-white/5 rounded-2xl border border-white/10 p-5 flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white">{row.m}</span>
                    <span className="px-2 py-1 rounded-md bg-indigo-500/20 text-indigo-400 text-xs font-bold">{row.p}</span>
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Due Date</span>
                      <span className="text-gray-300 text-sm">{row.d}</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Amount</span>
                      <span className="text-xl font-bold text-indigo-400">₹{row.a}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final Positioning */}
      <section className="py-16 md:py-24 px-4 sm:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-8 sm:p-12 md:p-20 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[2rem] md:rounded-[3rem] relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl md:text-5xl font-black mb-6 md:mb-8 leading-tight">
                THIS IS NOT A MARKETING CAMPAIGN. <br />
                <span className="text-indigo-200">THIS IS A CITY-WIDE ATTENTION TAKEOVER.</span>
              </h3>
              <p className="text-base md:text-xl text-indigo-100/80 mb-8 md:mb-12 max-w-2xl mx-auto">
                Designed to make Ukiyo the most talked-about and attended event in Ahmedabad.
              </p>
              <button className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-white text-indigo-600 font-black rounded-full hover:scale-105 transition-transform shadow-xl shadow-black/20">
                LET'S BUILD SOMETHING UNMISSABLE
              </button>
            </div>
          </motion.div>
          
          <div className="mt-12 md:mt-16 flex flex-col items-center">
            <div className="text-xl md:text-2xl font-black tracking-tighter mb-2">INFLURUNNER</div>
            <p className="text-gray-500 uppercase tracking-[0.4em] text-[8px] md:text-[10px] font-bold px-4">
              Driving Attention. Creating Demand. Delivering Crowd.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center text-gray-600 text-sm">
        &copy; 2026 Influrunner. All rights reserved. | Ukiyo Events Weekend Domination Plan
      </footer>
    </div>
  );
}
