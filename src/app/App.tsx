import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { AnimatedSection } from "./components/AnimatedSection";
import { AnimatedCounter } from "./components/AnimatedCounter";
import { VdalDashboard } from "./components/VdalDashboard";
import connectOnceImage from "@/assets/aa9aca563c0f2133177085ba75cd9dfc67490e90.png";
import governCentrallyImage from "@/assets/473925677cb4e93acc6f6ce846c62301d9ebdabe.png";
import consumeEverywhereImage from "@/assets/8aae6f755f3f787f5852f981306c0dbc53105035.png";
import {
  Play,
  ArrowRight,
  Database,
  Shield,
  BarChart3,
  Zap,
  Lock,
  Eye,
  Mail,
  MessageSquare,
  Layers,
  ShieldCheck,
  Sparkles,
  Building2,
  Users,
  LineChart,
  ServerCog,
  Landmark,
  HeartPulse,
  AlertTriangle,
  Lightbulb,
  X,
  CheckCircle2,
  Rocket,
  User,
  Puzzle,
  Copy,
  TrendingUp,
  Fingerprint,
  BrainCircuit,
} from "lucide-react";

import svgPaths from "../imports/svg-jhpm4g6u1h";
import svgPaths2 from "../imports/svg-gux9igmver";
import svgPaths3 from "../imports/svg-2m2jbujpuw";
import step1Svg from "../imports/Frame_427321699.svg";
import step1Img from "@/assets/42899d389de95d42bb47b2a077def5cd8cf025c6.png";
import imgModernScreenMockup from "@/assets/160a0878cd016272842cabb04b48536a124fbb28.png";
import imgImage24 from "@/assets/b17dbaed30e82126ed92086375355fcf862c6f72.png";
import imgImage25 from "@/assets/a161928b0049ac2be06d3ac0628e48c277b1f1e6.png";
import imgImage26 from "@/assets/23eaf183215e0b1cc108f43a0e5acd2815fdd935.png";
import imgImage27 from "@/assets/c52b217f11e0c5802b08c5acd8a6bbb17f5e964f.png";
import imgImage31 from "@/assets/532b690cb335fd0c6a54ac0a006a5ec7fc0b21e2.png";
import imgImage28 from "@/assets/98a0ade24303cc5074fe1bbe03a34647f6010517.png";
import imgImage30 from "@/assets/c9733a2526845a674180ad1da3123d01fb5a4db5.png";
import imgImage32 from "@/assets/97ffe584cecf63cae077feb6d4eac23b0dc39868.png";
import imgMetricsSection from "@/assets/dffb7edc4085b84a2726072f83d754f0c1c2118c.png";
import imgLogoSnowflake from "@/assets/899484b5cc8bc650cb8a23804cbcdc919c2fcb25.png";
import imgLogoDatabricks from "@/assets/28fe7f8b6c716f8322cfee04e4e70457cd271498.png";
import imgLogoBigQuery from "@/assets/158e886514acb2513f3bad36ede9271057485d5b.png";
import imgLogoS3 from "@/assets/32428709497cc283f6bd9635dbdfff0f949e6aa5.png";
import imgArchitecture from "@/assets/5cbe6e1c13b69092400c88dbd1a92c17fbb8c9de.png";

// ─── VDAL Logo ───
function VdalLogo({ color = "#187BAE", textColor = "#012234" }: { color?: string; textColor?: string }) {
  return (
    <div className="flex flex-col items-start">
      <svg width="99" height="26" viewBox="0 0 98.5293 25.8066" fill="none">
        <path d={svgPaths.p114b4400} fill={color} />
      </svg>
      <svg width="92" height="7" viewBox="0 0 91.7306 6.95294" fill="none" className="ml-[6px] mt-[4px]">
        {[
          svgPaths.p12cb100, svgPaths.p11bc31f0, svgPaths.p2bd70980, svgPaths.p315bb280,
          svgPaths.p1d699700, svgPaths.p3ccc8100, svgPaths.p24d4d970, svgPaths.p3c3be600,
          svgPaths.pc58d900, svgPaths.p321f3800, svgPaths.p28041200, svgPaths.pf919800,
          svgPaths.pba7c440, svgPaths.p19944fc0, svgPaths.p1d588200, svgPaths.p2fc7c900,
          svgPaths.p38002f00, svgPaths.p2d69d180, svgPaths.p1b84c080, svgPaths.p3509b080,
          svgPaths.p7742300, svgPaths.p39d17300,
        ].map((d, i) => (
          <path key={i} d={d} fill={textColor} />
        ))}
      </svg>
    </div>
  );
}

// ─── Header ───
function Header({ trialModalOpen, setTrialModalOpen, formSubmitted, setFormSubmitted, formData, setFormData, openTrialModal }: { trialModalOpen: boolean; setTrialModalOpen: (v: boolean) => void; formSubmitted: boolean; setFormSubmitted: (v: boolean) => void; formData: { name: string; email: string; company: string }; setFormData: (v: { name: string; email: string; company: string }) => void; openTrialModal: () => void; }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Architecture", href: "#architecture" },
    { label: "About", href: "#about" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Features", href: "#features" },
    { label: "Case Study", href: "#case-study" },
    { label: "Who It's For", href: "#who-its-for" },
  ];

  return (
    <>
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-3 px-4"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`max-w-[1280px] w-full rounded-2xl transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-lg shadow-sm"
            : "bg-white/80 backdrop-blur-sm"
        }`}
      >
        <div className="flex items-center justify-between px-4 lg:px-6 py-2.5">
          <VdalLogo />
          <nav className="hidden md:flex items-center gap-0.5">
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                  e.preventDefault();
                  document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-3 py-1.5 rounded-lg text-[#535862] font-['DM_Sans',sans-serif] text-[14px] hover:text-[#181d27] hover:bg-black/[0.04] transition-colors cursor-pointer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                {item.label}
              </motion.a>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <motion.button
              className="px-5 py-2 rounded-lg bg-[#187BAE] text-white font-['DM_Sans',sans-serif] text-[14px] hover:bg-[#13628b] transition-colors cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={openTrialModal}
            >
              Try For Free
            </motion.button>
          </div>
          <button
            className="md:hidden p-2 cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="space-y-1.5">
              <motion.div
                className="w-6 h-0.5 bg-gray-600"
                animate={mobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              />
              <motion.div
                className="w-6 h-0.5 bg-gray-600"
                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              />
              <motion.div
                className="w-6 h-0.5 bg-gray-600"
                animate={mobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              />
            </div>
          </button>
        </div>
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden border-t border-gray-100"
            >
              <div className="px-4 py-4 space-y-2">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="block w-full text-left px-3 py-2 text-[#414651] font-['DM_Sans',sans-serif] font-semibold"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-2">
                  <button className="w-full px-4 py-2.5 rounded-lg bg-[#187BAE] text-white font-['DM_Sans',sans-serif] font-semibold" onClick={() => { openTrialModal(); setMobileMenuOpen(false); }}>Try For Free</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>

      {/* Trial Modal */}
      <AnimatePresence>
        {trialModalOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setTrialModalOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            {/* Modal */}
            <motion.div
              className="relative w-full max-w-[460px] bg-white rounded-2xl shadow-2xl overflow-hidden"
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              {/* Close button */}
              <button
                onClick={() => setTrialModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-gray-100 transition-colors z-10 cursor-pointer"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>

              {!formSubmitted ? (
                <div className="p-8">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-[#187BAE]/10 flex items-center justify-center">
                      <Rocket className="w-5 h-5 text-[#187BAE]" />
                    </div>
                    <h3 className="font-['Host_Grotesk',sans-serif] text-[22px] text-[#181d27]">Start Your Free Trial</h3>
                  </div>
                  <p className="text-[#535862] font-['DM_Sans',sans-serif] text-[14px] mb-6 ml-[52px]">
                    Get 14 days of full access. No credit card required.
                  </p>

                  {/* Benefits */}
                  <div className="flex flex-col gap-2.5 mb-6 p-4 bg-[#f8fafb] rounded-xl">
                    {[
                      "Unlimited virtual data layer connections",
                      "Full governance & access controls",
                      "Real-time analytics dashboard",
                    ].map((benefit) => (
                      <div key={benefit} className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#187BAE] shrink-0" />
                        <span className="text-[#414651] font-['DM_Sans',sans-serif] text-[13px]">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Form */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setFormSubmitted(true);
                    }}
                    className="flex flex-col gap-3.5"
                  >
                    <div>
                      <label className="block text-[12px] text-[#535862] font-['DM_Sans',sans-serif] mb-1.5">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="John Doe"
                          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#e9eaeb] bg-white text-[14px] font-['DM_Sans',sans-serif] text-[#181d27] placeholder:text-gray-300 focus:outline-none focus:border-[#187BAE] focus:ring-2 focus:ring-[#187BAE]/10 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[12px] text-[#535862] font-['DM_Sans',sans-serif] mb-1.5">Work Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="john@company.com"
                          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#e9eaeb] bg-white text-[14px] font-['DM_Sans',sans-serif] text-[#181d27] placeholder:text-gray-300 focus:outline-none focus:border-[#187BAE] focus:ring-2 focus:ring-[#187BAE]/10 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[12px] text-[#535862] font-['DM_Sans',sans-serif] mb-1.5">Company Name</label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Acme Inc."
                          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#e9eaeb] bg-white text-[14px] font-['DM_Sans',sans-serif] text-[#181d27] placeholder:text-gray-300 focus:outline-none focus:border-[#187BAE] focus:ring-2 focus:ring-[#187BAE]/10 transition-all"
                        />
                      </div>
                    </div>
                    <motion.button
                      type="submit"
                      className="mt-2 w-full py-3 rounded-lg bg-[#187BAE] text-white font-['DM_Sans',sans-serif] text-[15px] hover:bg-[#13628b] transition-colors cursor-pointer"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Start Free Trial
                    </motion.button>
                  </form>
                  <p className="text-center text-[11px] text-[#9b9fa6] font-['DM_Sans',sans-serif] mt-4">
                    By signing up, you agree to our Terms of Service and Privacy Policy.
                  </p>
                </div>
              ) : (
                /* Success State */
                <motion.div
                  className="p-8 flex flex-col items-center text-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <motion.div
                    className="w-16 h-16 rounded-full bg-[#187BAE]/10 flex items-center justify-center mb-5"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.2 }}
                  >
                    <CheckCircle2 className="w-8 h-8 text-[#187BAE]" />
                  </motion.div>
                  <h3 className="font-['Host_Grotesk',sans-serif] text-[22px] text-[#181d27] mb-2">Thank You!</h3>
                  <p className="text-[#535862] font-['DM_Sans',sans-serif] text-[14px] mb-1">
                    Thanks for your interest, {formData.name.split(" ")[0] || "there"}!
                  </p>
                  <p className="text-[#717680] font-['DM_Sans',sans-serif] text-[13px] mb-6 max-w-[300px]">
                    Our team will get in touch with you soon at <span className="text-[#187BAE]">{formData.email}</span>.
                  </p>
                  <motion.button
                    onClick={() => setTrialModalOpen(false)}
                    className="px-8 py-2.5 rounded-lg bg-[#187BAE] text-white font-['DM_Sans',sans-serif] text-[14px] hover:bg-[#13628b] transition-colors cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Got It
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Hero Section ───
function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const mockupY = useTransform(scrollYProgress, [0, 0.3], [0, 100]);

  return (
    <section ref={ref} className="relative bg-white overflow-hidden pt-[120px] pb-0">
      {/* Grid background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, #e9eaeb 1px, transparent 1px),
              linear-gradient(to bottom, #e9eaeb 1px, transparent 1px)
            `,
            backgroundSize: "96px 96px",
            mask: "radial-gradient(ellipse at center top, black 0%, transparent 70%)",
            WebkitMask: "radial-gradient(ellipse at center top, black 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-8">
        {/* Badge */}
        <AnimatedSection className="flex justify-center mb-6">
          <motion.div
            className="flex items-center gap-2 bg-white border border-[#d5d7da] rounded-[10px] px-3 py-1.5 shadow-sm cursor-pointer"
            whileHover={{ scale: 1.05, boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
          >
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-[#187BAE]" />
              <span className="font-['DM_Sans',sans-serif] font-medium text-[14px] text-[#414651]">
                Trusted by 50+ Enterprise Teams
              </span>
            </div>
          </motion.div>
        </AnimatedSection>

        {/* Heading */}
        <AnimatedSection delay={0.1} className="text-center mb-6">
          <h1 className="font-['Host_Grotesk',sans-serif] font-semibold text-[42px] md:text-[60px] leading-[1.15] tracking-[-1.2px] text-[#181d27]">
            Access all your enterprise{" "}
            <span className="inline-flex align-middle relative -top-[2px]">
              <span className="w-[40px] h-[40px] md:w-[52px] md:h-[52px] rounded-xl bg-[#187BAE] flex items-center justify-center shadow-sm">
                <Database className="w-[20px] h-[20px] md:w-[26px] md:h-[26px] text-white" strokeWidth={2.2} />
              </span>
            </span>{" "}
            data,
            <br />
            <span className="inline-flex align-middle relative -top-[2px]">
              <span className="w-[40px] h-[40px] md:w-[52px] md:h-[52px] rounded-xl bg-[#079455] flex items-center justify-center shadow-sm">
                <ShieldCheck className="w-[20px] h-[20px] md:w-[26px] md:h-[26px] text-white" strokeWidth={2.2} />
              </span>
            </span>{" "}
            Without moving it
          </h1>
        </AnimatedSection>

        {/* Subheading */}
        <AnimatedSection delay={0.2} className="text-center mb-12 max-w-[768px] mx-auto">
          <p className="font-['DM_Sans',sans-serif] text-[18px] md:text-[20px] leading-[30px] text-[#535862]">
            A virtual data layer that unifies distributed data sources and delivers real-time analytics with full governance.
          </p>
        </AnimatedSection>

        {/* Dashboard mockup */}
        <AnimatedSection delay={0.4}>
          <motion.div
            className="relative max-w-[1200px] mx-auto"
            style={{ y: mockupY }}
          >
            <div className="bg-white p-1 rounded-t-[32px] rounded-b-none border border-black/8 border-b-0 shadow-[0px_12px_16px_0px_rgba(10,13,18,0.08),0px_4px_6px_0px_rgba(10,13,18,0.03)]">
              <div className="bg-white p-1 rounded-t-[28px] rounded-b-none shadow-[inset_0px_0px_6px_2px_rgba(10,13,18,0.08)]">
                <div className="bg-[#fafafa] rounded-t-[24px] rounded-b-none overflow-hidden border-2 border-[#e9eaeb] border-b-0">
                  <VdalDashboard />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── Social Proof ───
function SocialProofSection() {
  const logos = [
    { src: imgImage24, alt: "STC", width: 96, height: 48 },
    { src: imgImage25, alt: "Partner", width: 200, height: 48 },
    { src: imgImage26, alt: "DataHub", width: 180, height: 48 },
    { src: imgImage27, alt: "MasterWorks", width: 133, height: 52 },
  ];

  return (
    <section className="bg-white py-20 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-8">
        <AnimatedSection className="text-center mb-10">
          <p className="font-['DM_Sans',sans-serif] font-medium text-[16px] text-[#535862]">
            Trusted by leading enterprises for unified data analytics
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {logos.map((logo, i) => (
              <motion.div
                key={i}
                className="grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
                whileHover={{ scale: 1.1 }}
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  style={{ height: logo.height, width: logo.width }}
                  className="object-contain"
                />
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── Architecture Section ───
function ArchitectureSection() {
  const highlights = [
    { icon: Database, label: "Unified Data Layer", desc: "Connect all sources without data movement" },
    { icon: Shield, label: "Governed Access", desc: "Identity control, central audit & compliance" },
    { icon: BarChart3, label: "Real-Time Insights", desc: "Cross-source analytics with execution lineage" },
    { icon: Zap, label: "Seamless Integration", desc: "From data lakes to BI tools in one platform" },
  ];

  return (
    <section id="architecture" className="bg-gradient-to-b from-[#f8fafb] to-white py-24 overflow-hidden scroll-mt-24">
      <div className="max-w-[1280px] mx-auto px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="font-['DM_Sans',sans-serif] font-semibold text-[16px] text-[#13628b] mb-3">ARCHITECTURE</p>
          <h2 className="font-['Host_Grotesk',sans-serif] font-semibold text-[32px] md:text-[40px] leading-[44px] tracking-[-0.8px] text-[#181d27] mb-5 max-w-[768px] mx-auto">
            <span>End-to-end </span>
            <span className="text-[#187BAE]">enterprise data architecture</span>
          </h2>
          <p className="font-['DM_Sans',sans-serif] text-[18px] md:text-[20px] leading-[30px] text-[#535862] max-w-[640px] mx-auto">
            See how VDAL sits at the heart of your data ecosystem — connecting sources, integration layers, and consumption tools seamlessly.
          </p>
        </AnimatedSection>

        {/* Architecture Diagram */}
        <AnimatedSection delay={0.15}>
          <motion.div
            className="relative rounded-2xl border border-[#e9eaeb] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] p-4 md:p-8 group"
            whileHover={{ boxShadow: "0 8px 40px rgba(24,123,174,0.1)" }}
            transition={{ duration: 0.4 }}
          >
            {/* Subtle glow behind the diagram */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#187BAE]/3 via-transparent to-[#187BAE]/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <img
              src={imgArchitecture}
              alt="VDAL Enterprise Architecture Diagram"
              className="w-full h-auto relative z-10 rounded-lg"
            />
          </motion.div>
        </AnimatedSection>

        {/* Highlight cards below the diagram */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {highlights.map((item, i) => (
            <AnimatedSection key={item.label} delay={0.2 + i * 0.08}>
              <motion.div
                className="flex items-start gap-3 p-5 rounded-xl border border-[#e9eaeb] bg-white hover:border-[#187BAE]/20 transition-colors duration-300 h-full"
                whileHover={{ y: -3, boxShadow: "0 6px 20px rgba(24,123,174,0.08)" }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <div className="w-10 h-10 rounded-lg bg-[#187BAE]/8 flex items-center justify-center shrink-0 group">
                  <item.icon size={20} className="text-[#187BAE]" />
                </div>
                <div>
                  <h4 className="font-['DM_Sans',sans-serif] font-semibold text-[15px] text-[#181d27] mb-1">{item.label}</h4>
                  <p className="font-['DM_Sans',sans-serif] text-[13px] text-[#535862] leading-[19px]">{item.desc}</p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features Section (Analytics) ───
function AnalyticsFeaturesSection() {
  const features = [
    {
      iconPath: svgPaths2.p3411ac80,
      iconViewBox: "0 0 22.1052 22",
      title: "Mission-Driven",
      desc: "We believe enterprise data should be accessible, governed, and unified without complexity.",
    },
    {
      iconPath: svgPaths2.p30dd5f00,
      iconViewBox: "0 0 18.865 22.0001",
      title: "Trust-First",
      desc: "Built for regulated industries where governance, security, and audit compliance are non-negotiable.",
    },
    {
      iconPath: svgPaths2.p3f0c2100,
      iconViewBox: "0 0 21.0104 21",
      title: "Insight-Driven",
      desc: "Commitment to clarity, reliability, and actionable insights, avoiding unnecessary history or marketing fluff.",
    },
  ];

  const challenges = [
    { icon: Puzzle, title: "Fragmentation", desc: "Data is fragmented across disconnected systems and teams, creating silos." },
    { icon: Copy, title: "Redundancy", desc: "Different units rebuild integrations for the same datasets repeatedly." },
    { icon: TrendingUp, title: "Cost & Compliance", desc: "Analytical copies proliferate, increasing infrastructure cost and compliance exposure." },
    { icon: ShieldCheck, title: "Security Gaps", desc: "Sensitive data protection varies across systems and consumption channels." },
    { icon: Fingerprint, title: "Traceability", desc: "Lack of centralized traceability into data access behavior and processing." },
    { icon: BrainCircuit, title: "AI Stagnation", desc: "AI initiatives stall due to lack of trusted, governed, real-time data." },
  ];

  return (
    <section id="about" className="bg-white py-24 overflow-hidden scroll-mt-24">
      <div className="max-w-[1280px] mx-auto px-8">
        <AnimatedSection>
          <p className="font-['DM_Sans',sans-serif] font-semibold text-[16px] text-[#13628b] mb-3">ABOUT VDAL</p>
          <h2 className="font-['Host_Grotesk',sans-serif] font-semibold text-[32px] md:text-[40px] leading-[44px] tracking-[-0.8px] text-[#181d27] mb-5 max-w-[768px]">
            <span>Simplifying </span>
            <span className="text-[#187BAE]">enterprise data access</span>
            <span> for the modern organization</span>
          </h2>
          <p className="font-['DM_Sans',sans-serif] text-[18px] md:text-[20px] leading-[30px] text-[#535862] max-w-[768px]">
            VDAL enables real-time access to all enterprise data through a unified virtual layer without moving data.
          </p>
        </AnimatedSection>

        {/* Value cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {features.map((feature, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <motion.div
                className="bg-[#fafafa] p-6 h-full group cursor-pointer flex flex-col rounded-2xl"
                whileHover={{
                  y: -4,
                  boxShadow: "0 12px 24px rgba(0,0,0,0.06)",
                  transition: { duration: 0.2 },
                }}
              >
                <div className="w-12 h-12 rounded-[10px] bg-[#187BAE] flex items-center justify-center mb-16 border-2 border-white/12 shadow-[inset_0px_0px_0px_1px_rgba(10,13,18,0.18),inset_0px_-2px_0px_0px_rgba(10,13,18,0.05),0px_1px_2px_0px_rgba(10,13,18,0.05)] group-hover:scale-110 transition-transform">
                  <svg width="20" height="20" viewBox={feature.iconViewBox} fill="none">
                    <path d={feature.iconPath} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div className="flex flex-col gap-4 mt-auto">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-['DM_Sans',sans-serif] font-semibold text-[24px] leading-[28px] text-[#181d27]">{feature.title}</h3>
                    <p className="font-['DM_Sans',sans-serif] text-[16px] leading-[24px] text-[#535862]">{feature.desc}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Challenge cards */}
        <AnimatedSection delay={0.2}>
          <div className="mt-20 mb-4">
            <h3 className="font-['Host_Grotesk',sans-serif] font-semibold text-[28px] md:text-[32px] leading-[38px] tracking-[-0.5px] text-[#181d27] text-center">
              The challenges we <span className="text-[#187BAE]">solve</span>
            </h3>
            <p className="font-['DM_Sans',sans-serif] text-[16px] md:text-[18px] leading-[28px] text-[#535862] text-center mt-3 max-w-[600px] mx-auto">
              Enterprise data teams face growing complexity. VDAL addresses the root causes.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {challenges.map((challenge, i) => {
            const Icon = challenge.icon;
            return (
              <AnimatedSection key={challenge.title} delay={0.1 + i * 0.08}>
                <motion.div
                  className="relative p-6 rounded-2xl border border-[#e0eaf1] h-full cursor-pointer overflow-hidden group"
                  style={{
                    background: "linear-gradient(135deg, #ffffff 0%, #eef5fa 60%, #ddeaf3 100%)",
                  }}
                  whileHover={{
                    y: -4,
                    boxShadow: "0 12px 28px rgba(24,123,174,0.1)",
                    transition: { duration: 0.25 },
                  }}
                >
                  <div className="w-11 h-11 rounded-xl bg-white/70 border border-[#d0dfe9] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={20} className="text-[#187BAE]" strokeWidth={1.8} />
                  </div>
                  <h4 className="font-['DM_Sans',sans-serif] font-semibold text-[20px] leading-[24px] text-[#181d27] mb-2">{challenge.title}</h4>
                  <p className="font-['DM_Sans',sans-serif] text-[15px] leading-[23px] text-[#535862]">{challenge.desc}</p>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── How VDAL Works (Steps Section) ───
function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const [activeStep, setActiveStep] = useState(0);
  const [stepProgressVal, setStepProgressVal] = useState(0);

  // Map scroll progress to active step and track progress within each step
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (value) => {
      let newStep = 0;
      let progress = 0;
      if (value < 0.33) {
        newStep = 0;
        progress = Math.min(value / 0.33, 1) * 100;
      } else if (value < 0.66) {
        newStep = 1;
        progress = Math.min((value - 0.33) / 0.33, 1) * 100;
      } else {
        newStep = 2;
        progress = Math.min((value - 0.66) / 0.34, 1) * 100;
      }
      setActiveStep(newStep);
      setStepProgressVal(progress);
    });
    return unsubscribe;
  }, [scrollYProgress]);

  const steps = [
    {
      step: "STEP 1",
      title: "Connect Once",
      desc: "Connect to all your data sources, cloud, on-prem, data lakes through a single integration layer.",
    },
    {
      step: "STEP 2",
      title: "Govern Centrally",
      desc: "Apply unified security policies, access controls, and data governance across all connected sources.",
    },
    {
      step: "STEP 3",
      title: "Consume Everywhere",
      desc: "Access governed data from any tool, BI platforms, applications, or AI systems with inherited policies.",
    },
  ];

  return (
    <section id="how-it-works" ref={sectionRef} className="relative bg-white scroll-mt-24" style={{ height: "200vh" }}>
      <div className="sticky top-0 h-screen flex items-center overflow-hidden relative">
        <div className="max-w-[1280px] mx-auto px-8 w-full relative">
          {/* Header */}
          <div className="mb-10">
            <p className="font-['DM_Sans',sans-serif] font-semibold text-[16px] text-[#13628b] mb-3">HOW VDAL WORKS</p>
            <h2 className="font-['Host_Grotesk',sans-serif] font-semibold text-[28px] md:text-[36px] leading-[44px] tracking-[-0.72px] text-[#181d27] mb-5 max-w-[600px]">
              From data to insight instantly, across all systems
            </h2>
            <p className="font-['DM_Sans',sans-serif] text-[18px] md:text-[20px] leading-[30px] text-[#535862] max-w-[600px]">
              Three simple steps to transform how your organization accesses and governs data.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Steps — left side */}
            <div className="w-full lg:w-[42%] flex flex-col">
              {steps.map((step, i) => {
                const isActive = activeStep === i;
                const isPast = i < activeStep;
                return (
                  <motion.div
                    key={i}
                    className="relative pl-6 py-4 flex-1 flex flex-col justify-center"
                    animate={{ opacity: isPast || isActive ? 1 : 0.45 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  >
                    {/* Left border track */}
                    <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#e9eaeb]" />

                    {/* Active / past border fill */}
                    <motion.div
                      className="absolute left-0 top-0 w-[4px]"
                      animate={{
                        height: isPast || isActive ? "100%" : "0%",
                        backgroundColor: isPast || isActive ? "#187bae" : "#e9eaeb",
                      }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    />

                    {/* Step label */}
                    <motion.p
                      className="font-['DM_Sans',sans-serif] font-semibold text-[16px] leading-[24px] mb-1"
                      animate={{ color: isPast || isActive ? "#13628b" : "#94a3b8" }}
                      transition={{ duration: 0.5 }}
                    >
                      {step.step}
                    </motion.p>

                    {/* Step title */}
                    <motion.p
                      className="font-['Host_Grotesk',sans-serif] font-semibold text-[20px] leading-[28px] mb-1"
                      animate={{ color: isPast || isActive ? "#181d27" : "#94a3b8" }}
                      transition={{ duration: 0.5 }}
                    >
                      {step.title}
                    </motion.p>

                    {/* Step description — always visible */}
                    <motion.p
                      className="font-['DM_Sans',sans-serif] text-[16px] leading-[24px]"
                      animate={{ color: isPast || isActive ? "#535862" : "#b0b8c4" }}
                      transition={{ duration: 0.5 }}
                    >
                      {step.desc}
                    </motion.p>
                  </motion.div>
                );
              })}
            </div>

            {/* Architecture Diagram — right side */}
            <div className="w-full lg:w-[58%]">
              <div className="rounded-2xl overflow-hidden relative" style={{ height: 512 }}>
                {[
                  {
                    src: connectOnceImage,
                    alt: "Connect Once",
                  },
                  {
                    src: governCentrallyImage,
                    alt: "Govern Centrally",
                  },
                  {
                    src: consumeEverywhereImage,
                    alt: "Consume Everywhere",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0"
                    animate={{ opacity: activeStep === i ? 1 : 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Metrics Section (Dark background with image) ───
function MetricsSection() {
  const metrics = [
    { value: "60%", label: "Faster time-to-insight" },
    { value: "50%", label: "Reduction in data pipeline costs" },
    { value: "100%", label: "Audit trail coverage" },
    { value: "AI-Ready", label: "Analytics foundation", isText: true },
  ];

  return (
    <section className="relative overflow-hidden">
      <div className="relative">
        <img
          src={imgMetricsSection}
          alt="Data visualization"
          className="w-full h-[500px] object-cover"
        />
        <div className="absolute inset-0 flex items-center">
          {/* Rich layered background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#071e2e] via-[#0a3146] to-[#0d4060]" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #7fd4ff 1px, transparent 0)`,
              backgroundSize: "32px 32px",
            }}
          />
          {/* Top-left glow */}
          <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[#187bae]/20 blur-[120px]" />
          {/* Bottom-right glow */}
          <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#187BAE]/15 blur-[150px]" />
          {/* Center subtle glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[#7fd4ff]/5 blur-[100px]" />
          {/* Noise texture overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
              backgroundSize: "128px 128px",
            }}
          />

          <div className="max-w-[1280px] mx-auto px-8 w-full relative z-10">
            <AnimatedSection>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
                <div>
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm mb-4">
                    <Zap size={12} className="text-[#7fd4ff] mr-1.5" />
                    <span className="font-['DM_Sans',sans-serif] font-medium text-[13px] text-[#7fd4ff]">Impact Metrics</span>
                  </div>
                  <h2 className="font-['Host_Grotesk',sans-serif] font-semibold text-[28px] md:text-[36px] leading-[44px] text-white max-w-[500px]">
                    Measurable Business Value
                  </h2>
                </div>
                <p className="font-['DM_Sans',sans-serif] text-[16px] leading-[24px] text-[#9ac7dd] max-w-[320px]">
                  Real results from enterprises running on the VDAL platform.
                </p>
              </div>
            </AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {metrics.map((metric, i) => (
                <AnimatedSection key={i} delay={i * 0.12}>
                  <motion.div
                    className="relative rounded-2xl p-6 md:p-7 overflow-hidden cursor-pointer group"
                    style={{ backgroundColor: "rgba(255,255,255,0.07)" }}
                    whileHover={{
                      backgroundColor: "rgba(255,255,255,0.13)",
                      y: -4,
                      transition: { duration: 0.25 },
                    }}
                  >
                    {/* Subtle top accent line */}
                    <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-[#7fd4ff]/50 to-transparent" />

                    {/* Border */}
                    <div className="absolute inset-0 rounded-2xl border border-white/5" />

                    {/* Icon */}
                    <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center mb-5 border border-white/10">
                      {i === 0 && <Zap size={16} className="text-[#7fd4ff]" />}
                      {i === 1 && <BarChart3 size={16} className="text-[#7fd4ff]" />}
                      {i === 2 && <ShieldCheck size={16} className="text-[#7fd4ff]" />}
                      {i === 3 && <Sparkles size={16} className="text-[#7fd4ff]" />}
                    </div>

                    {/* Value */}
                    {metric.isText ? (
                      <p className="font-['DM_Sans',sans-serif] font-semibold text-[36px] md:text-[44px] leading-[1.1] text-white tracking-[-1px] mb-2">
                        {metric.value}
                      </p>
                    ) : (
                      <AnimatedCounter
                        target={metric.value}
                        className="font-['DM_Sans',sans-serif] font-semibold text-[36px] md:text-[44px] leading-[1.1] text-white tracking-[-1px] block mb-2"
                      />
                    )}

                    {/* Label */}
                    <p className="font-['DM_Sans',sans-serif] text-[14px] md:text-[15px] leading-[20px] text-[#9ac7dd]">
                      {metric.label}
                    </p>

                    {/* Decorative glow on hover */}
                    <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-[#7fd4ff]/0 group-hover:bg-[#7fd4ff]/10 blur-2xl transition-all duration-500" />
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Features Built Section ───
function FeaturesBuiltSection() {
  return (
    <section id="features" className="bg-white py-24 overflow-hidden scroll-mt-24">
      <div className="max-w-[1280px] mx-auto px-8">
        <AnimatedSection className="text-center mb-5">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#ecfdf3] border border-[#abefc6] mb-4">
            <span className="font-['DM_Sans',sans-serif] font-medium text-[14px] text-[#067647]">Solutions</span>
          </div>
          <h2 className="font-['Host_Grotesk',sans-serif] font-semibold text-[28px] md:text-[36px] leading-[44px] tracking-[-0.72px] text-[#181d27]">
            Everything you need to unify your data
          </h2>
        </AnimatedSection>
        <AnimatedSection delay={0.1} className="text-center mb-16 max-w-[768px] mx-auto">
          <p className="font-['DM_Sans',sans-serif] text-[18px] md:text-[20px] leading-[30px] text-[#535862]">
            A complete virtual data platform built for performance, security, and scale.
          </p>
        </AnimatedSection>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 auto-rows-auto">
          {/* Card 1 — Unified Data Access (Large, spans 4 cols) */}
          <AnimatedSection delay={0.1} className="md:col-span-4">
            <motion.div
              className="relative bg-white rounded-2xl p-8 h-full min-h-[320px] overflow-hidden group cursor-pointer flex flex-col justify-between border border-[#e9eaeb]"
              whileHover={{ y: -3, borderColor: "rgba(24,123,174,0.2)", boxShadow: "0 8px 30px rgba(24,123,174,0.06)" }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-[#f0f7fb] flex items-center justify-center mb-5 border border-[#d9eaf3] group-hover:bg-[#187BAE]/10 group-hover:border-[#187BAE]/20 transition-colors duration-300">
                  <Database size={20} className="text-[#187BAE]" />
                </div>
                <h3 className="font-['Host_Grotesk',sans-serif] font-semibold text-[22px] md:text-[26px] text-[#181d27] mb-2 tracking-[-0.5px]">
                  Single Unified Access Layer
                </h3>
                <p className="font-['DM_Sans',sans-serif] text-[16px] leading-[24px] text-[#535862] max-w-[420px]">
                  One integration point for analysts, applications, reports, and AI workloads. Eliminate point-to-point complexity and reduce infrastructure overhead.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-6">
                {[
                  { src: imgLogoSnowflake, alt: "Snowflake", w: 140, h: 24 },
                  { src: imgLogoDatabricks, alt: "Databricks", w: 140, h: 24 },
                  { src: imgLogoBigQuery, alt: "BigQuery", w: 160, h: 24 },
                  { src: imgLogoS3, alt: "Amazon S3", w: 170, h: 24 },
                ].map((logo) => (
                  <motion.div
                    key={logo.alt}
                    className="rounded-lg px-4 py-2 border border-[#e9eaeb] flex items-center justify-center h-10 bg-[#fafafa] group-hover:border-[#187BAE]/15 transition-colors duration-300"
                    whileHover={{ scale: 1.04 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  >
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      style={{ width: logo.w, height: logo.h }}
                      className="object-contain opacity-80 transition-opacity duration-300"
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatedSection>

          {/* Card 2 — Governance (Spans 2 cols) */}
          <AnimatedSection delay={0.2} className="md:col-span-2">
            <motion.div
              className="relative bg-white rounded-2xl p-7 h-full min-h-[320px] overflow-hidden group cursor-pointer flex flex-col border border-[#e9eaeb]"
              whileHover={{ y: -3, borderColor: "rgba(24,123,174,0.2)", boxShadow: "0 8px 30px rgba(24,123,174,0.06)" }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            >
              <div className="w-10 h-10 rounded-lg bg-[#f0f7fb] flex items-center justify-center mb-5 border border-[#d9eaf3] group-hover:bg-[#187BAE]/10 group-hover:border-[#187BAE]/20 transition-colors duration-300">
                <Shield size={20} className="text-[#187BAE]" />
              </div>
              <h3 className="font-['Host_Grotesk',sans-serif] font-semibold text-[20px] text-[#181d27] mb-2 tracking-[-0.3px]">
                Governance Inheritance
              </h3>
              <p className="font-['DM_Sans',sans-serif] text-[15px] leading-[22px] text-[#535862] mb-5">
                Inherited security policies, row-level access, and column masking flow automatically across every virtual view and downstream consumer.
              </p>
              <div className="mt-auto space-y-2.5">
                {[
                  { label: "Policy Inheritance", pct: "92%" },
                  { label: "Audit Coverage", pct: "100%" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between mb-1">
                      <span className="font-['DM_Sans',sans-serif] text-[12px] text-[#535862]">{item.label}</span>
                      <span className="font-['DM_Sans',sans-serif] font-semibold text-[12px] text-[#187BAE]">{item.pct}</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#f0f7fb] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-[#187BAE]/60 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: item.pct }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.3 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatedSection>

          {/* Card 3 — Real-time Analytics (Spans 2 cols) */}
          <AnimatedSection delay={0.25} className="md:col-span-2">
            <motion.div
              className="relative bg-white rounded-2xl p-7 h-full min-h-[280px] overflow-hidden group cursor-pointer flex flex-col border border-[#e9eaeb]"
              whileHover={{ y: -3, borderColor: "rgba(24,123,174,0.2)", boxShadow: "0 8px 30px rgba(24,123,174,0.06)" }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            >
              <div className="w-10 h-10 rounded-lg bg-[#f0f7fb] flex items-center justify-center mb-5 border border-[#d9eaf3] group-hover:bg-[#187BAE]/10 group-hover:border-[#187BAE]/20 transition-colors duration-300">
                <BarChart3 size={20} className="text-[#187BAE]" />
              </div>
              <h3 className="font-['Host_Grotesk',sans-serif] font-semibold text-[20px] text-[#181d27] mb-2 tracking-[-0.3px]">
                KPI Views & Central Monitoring
              </h3>
              <p className="font-['DM_Sans',sans-serif] text-[15px] leading-[22px] text-[#535862]">
                Standardized KPI definitions with unified observability for queries, performance, and usage across all connected sources.
              </p>
              {/* Interactive mini chart */}
              {(() => {
                const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                const values = [35, 55, 40, 70, 50, 85, 60, 90, 75, 95, 80, 65];
                return (
                  <div className="mt-auto pt-4 flex items-end gap-1.5 h-20 relative">
                    {values.map((h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 relative flex flex-col items-center"
                        style={{ height: "100%" }}
                      >
                        <motion.div
                          className="w-full rounded-sm cursor-pointer mt-auto relative"
                          style={{ height: `${h}%`, backgroundColor: "rgba(24,123,174,0.1)" }}
                          initial={{ scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true }}
                          whileHover={{ backgroundColor: "rgba(24,123,174,0.45)", scaleX: 1.15 }}
                          transition={{ duration: 0.2 }}
                        >
                          <motion.div
                            className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#181d27] text-white font-['DM_Sans',sans-serif] text-[10px] px-1.5 py-0.5 rounded whitespace-nowrap pointer-events-none z-10"
                            initial={{ opacity: 0, y: 4 }}
                            whileHover={{ opacity: 1, y: 0 }}
                          >
                            {months[i]}: {h}ms
                            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[3px] border-r-[3px] border-t-[3px] border-l-transparent border-r-transparent border-t-[#181d27]" />
                          </motion.div>
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>
                );
              })()}
            </motion.div>
          </AnimatedSection>

          {/* Card 4 — Zero-Copy Architecture (Spans 2 cols) */}
          <AnimatedSection delay={0.3} className="md:col-span-2">
            <motion.div
              className="relative bg-white rounded-2xl p-7 h-full min-h-[280px] overflow-hidden group cursor-pointer flex flex-col border border-[#e9eaeb]"
              whileHover={{ y: -3, borderColor: "rgba(24,123,174,0.2)", boxShadow: "0 8px 30px rgba(24,123,174,0.06)" }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            >
              <div className="w-10 h-10 rounded-lg bg-[#f0f7fb] flex items-center justify-center mb-5 border border-[#d9eaf3] group-hover:bg-[#187BAE]/10 group-hover:border-[#187BAE]/20 transition-colors duration-300">
                <Layers size={20} className="text-[#187BAE]" />
              </div>
              <h3 className="font-['Host_Grotesk',sans-serif] font-semibold text-[20px] text-[#181d27] mb-2 tracking-[-0.3px]">
                Zero-Duplication Analytics
              </h3>
              <p className="font-['DM_Sans',sans-serif] text-[15px] leading-[22px] text-[#535862]">
                Query data in place without replication or ETL pipelines. VDAL virtualizes access, reducing storage costs and eliminating data drift.
              </p>
              <div className="mt-auto pt-5 flex items-center gap-3">
                {[
                  { value: "0", label: "Data copies" },
                  { value: "60%", label: "Cost saved" },
                  { value: "∞", label: "Scalability" },
                ].map((stat) => (
                  <div key={stat.label} className="flex-1 text-center bg-[#fafbfc] rounded-xl p-3 border border-[#f0f1f2] group-hover:border-[#187BAE]/15 transition-colors duration-300">
                    <p className="font-['DM_Sans',sans-serif] font-semibold text-[22px] text-[#187BAE]">{stat.value}</p>
                    <p className="font-['DM_Sans',sans-serif] text-[11px] text-[#717680]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatedSection>

          {/* Card 5 — AI-Ready Foundation (Spans 2 cols) */}
          <AnimatedSection delay={0.35} className="md:col-span-2">
            <motion.div
              className="relative bg-[#f8fbfd] rounded-2xl p-7 h-full min-h-[280px] overflow-hidden group cursor-pointer flex flex-col border border-[#e0eef5]"
              whileHover={{ y: -3, borderColor: "rgba(24,123,174,0.25)", boxShadow: "0 8px 30px rgba(24,123,174,0.06)" }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            >
              <div className="w-10 h-10 rounded-lg bg-[#187BAE]/10 flex items-center justify-center mb-5 border border-[#187BAE]/15 group-hover:bg-[#187BAE]/15 group-hover:border-[#187BAE]/25 transition-colors duration-300">
                <Zap size={20} className="text-[#187BAE]" />
              </div>
              <h3 className="font-['Host_Grotesk',sans-serif] font-semibold text-[20px] text-[#181d27] mb-2 tracking-[-0.3px]">
                AI-Powered Enterprise Scale
              </h3>
              <p className="font-['DM_Sans',sans-serif] text-[15px] leading-[22px] text-[#535862]">
                Enterprise-grade infrastructure meets AI-safe analytics — governed, real-time data feeds directly into ML models and pipelines with high availability built in.
              </p>
              <div className="mt-auto pt-4 flex gap-2 flex-wrap">
                {["High Availability", "AI-Safe Analytics", "Semantic Layer", "ML Pipelines"].map((tag) => (
                  <span key={tag} className="bg-white text-[#535862] font-['DM_Sans',sans-serif] text-[12px] font-medium px-2.5 py-1 rounded-md border border-[#e9eaeb] group-hover:border-[#187BAE]/20 group-hover:text-[#187BAE] transition-all duration-300">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ─── Enterprise Use Cases Section ───
const useCases = [
  {
    id: "semantic",
    label: "Semantic Layer",
    icon: Layers,
    title: "Semantic Layer & KPI Standardization",
    challenge:
      "Teams define KPIs and business views independently, causing inconsistent numbers across dashboards and repeated implementation effort.",
    solution:
      "VDAL leverages a dedicated semantic catalog to define standardized business views and KPI logic natively. Consumers access KPIs on the latest trusted data while inheriting unified governance, visibility controls, and centralized audit lineage — ensuring consistent insight delivery across BI, enterprise reporting, and AI workloads.",
    outcome:
      "Consistent KPIs, one semantic definition, inherited governance, zero duplication of semantic logic.",
  },
  {
    id: "datalake",
    label: "Data Lake",
    icon: Database,
    title: "Data Lake Virtualization & Federation",
    challenge:
      "Organizations maintain multiple data lakes and warehouses with redundant copies, leading to data drift, high storage costs, and fragmented governance.",
    solution:
      "VDAL federates queries across distributed data lakes, cloud warehouses, and on-prem stores through a single virtual access layer. Data stays in place while consumers query a unified, governed view — eliminating ETL sprawl and ensuring every query hits the freshest source of truth.",
    outcome:
      "Zero data copies, unified lake access, 60% lower storage costs, real-time freshness guaranteed.",
  },
  {
    id: "hybrid",
    label: "Hybrid",
    icon: ServerCog,
    title: "Hybrid & Multi-Cloud Integration",
    challenge:
      "Enterprise data spans AWS, Azure, GCP, and on-premise systems. Building point-to-point integrations creates fragile dependencies and compliance blind spots.",
    solution:
      "VDAL abstracts the complexity of hybrid environments into a single virtualized access point. Governance policies, access controls, and audit trails follow data across every cloud and on-prem boundary — without moving a single byte.",
    outcome:
      "One access layer across all clouds, consistent governance everywhere, zero cross-cloud data movement.",
  },
  {
    id: "ai",
    label: "AI-Assisted Analytics",
    icon: Sparkles,
    title: "AI-Assisted Analytics & ML Pipelines",
    challenge:
      "AI and ML teams spend 80% of their time preparing data — dealing with ungoverned extracts, stale snapshots, and missing lineage metadata.",
    solution:
      "VDAL provides AI workloads with governed, real-time, semantically enriched data through virtual endpoints. ML pipelines consume live data with full lineage, access policies, and schema metadata intact — enabling faster model training and trustworthy inference at scale.",
    outcome:
      "AI-safe data access, real-time ML feeds, full lineage and governance, zero prep overhead.",
  },
  {
    id: "digital",
    label: "Digital Application",
    icon: Building2,
    title: "Digital Application Data Services",
    challenge:
      "Application teams build custom data APIs for each project, resulting in duplicated logic, inconsistent data, and slow time-to-market.",
    solution:
      "VDAL exposes governed, virtualized data as consumable services for digital applications. Development teams access standardized, real-time data endpoints without building bespoke pipelines — accelerating delivery while maintaining enterprise-grade security and compliance.",
    outcome:
      "Reusable data services, 3x faster app delivery, consistent APIs, built-in compliance.",
  },
];

function EnterpriseUseCasesSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-8">
        <AnimatedSection className="text-center mb-5">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#f0f7fb] border border-[#d9eaf3] mb-4">
            <span className="font-['DM_Sans',sans-serif] font-medium text-[14px] text-[#187BAE]">Use Cases</span>
          </div>
          <h2 className="font-['Host_Grotesk',sans-serif] font-semibold text-[28px] md:text-[36px] leading-[44px] tracking-[-0.72px] text-[#181d27]">
            Enterprise Use Cases Powered by VDAL
          </h2>
        </AnimatedSection>
        <AnimatedSection delay={0.1} className="text-center mb-14 max-w-[768px] mx-auto">
          <p className="font-['DM_Sans',sans-serif] text-[18px] md:text-[20px] leading-[30px] text-[#535862]">
            Unified data access with governed virtualization and semantic intelligence
          </p>
        </AnimatedSection>

        {/* Layout: Vertical Tabs + Content */}
        <AnimatedSection delay={0.15}>
          <div className="bg-white rounded-2xl border border-[#e9eaeb] shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-6 md:gap-0">
            {/* Vertical Tabs — Left */}
            <div className="md:w-[280px] shrink-0 flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 md:pr-8 md:border-r md:border-[#e9eaeb]">
              {useCases.map((uc, i) => {
                const Icon = uc.icon;
                const isActive = activeTab === i;
                return (
                  <button
                    key={uc.id}
                    onClick={() => setActiveTab(i)}
                    className={`group relative flex items-center gap-3 px-4 py-3.5 rounded-xl font-['DM_Sans',sans-serif] text-left transition-all duration-300 cursor-pointer shrink-0 ${
                      isActive
                        ? "bg-[#f0f7fb] text-[#187BAE]"
                        : "bg-transparent text-[#535862] hover:bg-[#f9fafb] hover:text-[#181d27]"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTabIndicator"
                        className="absolute right-0 top-[20%] bottom-[20%] w-[3px] rounded-l-full bg-[#187BAE] hidden md:block"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 ${
                      isActive ? "bg-[#187BAE]/10" : "bg-[#f3f4f6] group-hover:bg-[#e9eaeb]"
                    }`}>
                      <Icon size={18} className={isActive ? "text-[#187BAE]" : "text-[#9b9ea4] group-hover:text-[#717680]"} />
                    </div>
                    <span className={`text-[14px] whitespace-nowrap md:whitespace-normal transition-colors duration-300 ${isActive ? "font-semibold" : "font-medium"}`}>
                      {uc.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Content — Right */}
            <div className="flex-1 md:pl-10 min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={useCases[activeTab].id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  {/* Title */}
                  <div className="flex items-start gap-3.5 mb-7">
                    <div className="w-11 h-11 rounded-xl bg-[#f0f7fb] border border-[#d9eaf3] flex items-center justify-center shrink-0 mt-0.5">
                      {(() => {
                        const Icon = useCases[activeTab].icon;
                        return <Icon size={22} className="text-[#187BAE]" />;
                      })()}
                    </div>
                    <div>
                      <h3 className="font-['Host_Grotesk',sans-serif] font-semibold text-[24px] md:text-[28px] text-[#181d27] tracking-[-0.5px] leading-tight">
                        {useCases[activeTab].title}
                      </h3>
                    </div>
                  </div>

                  {/* The Challenge */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2.5 mb-3">
                      <AlertTriangle size={15} className="text-[#f04438]" />
                      <span className="font-['DM_Sans',sans-serif] font-semibold text-[13px] tracking-[0.4px] text-[#b42318] uppercase">
                        The Challenge
                      </span>
                    </div>
                    <p className="font-['DM_Sans',sans-serif] text-[16px] leading-[26px] text-[#414651] pl-[24px]">
                      {useCases[activeTab].challenge}
                    </p>
                  </div>

                  {/* Divider */}
                  

                  {/* VDAL Solution */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2.5 mb-3">
                      <Lightbulb size={15} className="text-[#187BAE]" />
                      <span className="font-['DM_Sans',sans-serif] font-semibold text-[13px] tracking-[0.4px] text-[#187BAE] uppercase">
                        How VDAL Solves It
                      </span>
                    </div>
                    <p className="font-['DM_Sans',sans-serif] text-[16px] leading-[26px] text-[#414651] pl-[24px]">
                      {useCases[activeTab].solution}
                    </p>
                  </div>

                  {/* Divider */}
                  

                  {/* Key Outcome */}
                  <div className="flex items-start gap-3 bg-[#f6fef9] rounded-xl px-5 py-4 border border-[#d1fadf]">
                    <div className="w-6 h-6 rounded-full bg-[#17b26a] flex items-center justify-center shrink-0 mt-0.5">
                      <svg width="12" height="12" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5.5L4 7.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-['DM_Sans',sans-serif] font-semibold text-[12px] tracking-[0.4px] text-[#067647] uppercase block mb-1">
                        Key Outcome
                      </span>
                      <p className="font-['DM_Sans',sans-serif] font-medium text-[15px] leading-[24px] text-[#054f31]">
                        {useCases[activeTab].outcome}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── Testimonial Section (Multi Case Study Carousel) ───
function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const caseStudies = [
    {
      badge: "Case Study",
      logo: imgImage25,
      logoAlt: "ZATCA",
      quote:
        "ZATCA enables real-time governed analytics and eliminates data duplication using the VDAL Virtual Data Access Layer.",
      detail:
        "VDAL unified access to distributed enterprise data sources, allowing analytics teams to query trusted data in real time without building additional pipelines or analytical copies.",
      stats: [
        { value: "100%", label: "All connected in one integration" },
        { value: "70%", label: "Saved build time on custom data pipelines" },
        { value: "2x", label: "Performance and reporting speed" },
        { value: "80%", label: "Total audit coverage" },
      ],
    },
    {
      badge: "Case Study",
      logo: imgImage24,
      logoAlt: "STC",
      quote:
        "STC reduced data integration costs by 50% while achieving full regulatory compliance across their enterprise data ecosystem.",
      detail:
        "By deploying VDAL's virtual data layer, STC eliminated redundant data copies and unified governance policies across cloud and on-premise systems, accelerating their digital transformation.",
      stats: [
        { value: "50%", label: "Reduction in integration costs" },
        { value: "3x", label: "Faster compliance reporting" },
        { value: "100%", label: "Policy enforcement coverage" },
        { value: "40%", label: "Less infrastructure spend" },
      ],
    },
    {
      badge: "Case Study",
      logo: imgImage27,
      logoAlt: "MasterWorks",
      quote:
        "MasterWorks scaled their analytics infrastructure 10x without adding a single new data pipeline using VDAL's zero-copy architecture.",
      detail:
        "VDAL enabled MasterWorks to serve real-time analytics to over 200 internal teams from a single governed access layer, replacing a fragmented ETL landscape with unified virtual data access.",
      stats: [
        { value: "10x", label: "Analytics scale without new pipelines" },
        { value: "200+", label: "Teams served from one layer" },
        { value: "60%", label: "Reduction in storage costs" },
        { value: "99.9%", label: "Query availability uptime" },
      ],
    },
  ];

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setActiveIndex(
      (prev) => (prev + newDirection + caseStudies.length) % caseStudies.length
    );
  };

  const goToSlide = (index: number) => {
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 600 : -600, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -600 : 600, opacity: 0 }),
  };

  const current = caseStudies[activeIndex];

  return (
    <section id="case-study" className="bg-[#fafafa] py-24 overflow-hidden scroll-mt-24">
      <div className="max-w-[1280px] mx-auto px-8">
        <motion.div
          className="bg-white rounded-xl border border-[#e5e7eb] p-8 md:p-12 relative"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 left-2 md:-left-5 z-20">
            <motion.button
              className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border border-[#e5e7eb] shadow-lg flex items-center justify-center cursor-pointer hover:bg-[#f9fafb] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => paginate(-1)}
            >
              <ArrowRight size={18} className="text-[#414651] rotate-180" />
            </motion.button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-2 md:-right-5 z-20">
            <motion.button
              className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border border-[#e5e7eb] shadow-lg flex items-center justify-center cursor-pointer hover:bg-[#f9fafb] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => paginate(1)}
            >
              <ArrowRight size={18} className="text-[#414651]" />
            </motion.button>
          </div>

          {/* Carousel Content */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {/* Badge */}
                <div className="text-center mb-6">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#dbecf5] border border-[#9ac7dd]">
                    <span className="font-['DM_Sans',sans-serif] font-medium text-[14px] text-[#13628b]">
                      {current.badge}
                    </span>
                  </div>
                </div>

                {/* Logo */}
                <div className="flex justify-center mb-8">
                  <img
                    src={current.logo}
                    alt={current.logoAlt}
                    className="h-16 object-contain"
                  />
                </div>

                {/* Quote */}
                <div className="text-center mb-8 max-w-[920px] mx-auto">
                  <p className="font-['Host_Grotesk',sans-serif] font-medium text-[22px] md:text-[32px] leading-[1.35] tracking-[-0.64px] text-[#181d27] mb-6">
                    {current.quote}
                  </p>
                  <p className="font-['Host_Grotesk',sans-serif] text-[16px] md:text-[20px] leading-[1.5] tracking-[-0.4px] text-[#535862]">
                    {current.detail}
                  </p>
                </div>

                {/* Stats */}
                <div className="bg-[#fafafa] rounded-2xl p-8 md:p-16">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {current.stats.map((stat, i) => (
                      <div key={`${activeIndex}-${i}`} className="text-center">
                        <AnimatedCounter
                          target={stat.value}
                          className="font-['DM_Sans',sans-serif] font-semibold text-[36px] md:text-[48px] leading-[1.2] text-[#187BAE] tracking-[-1px] block"
                        />
                        <p className="font-['DM_Sans',sans-serif] font-semibold text-[14px] md:text-[16px] text-[#181d27] mt-2">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {caseStudies.map((_, i) => (
              <motion.button
                key={i}
                className={`h-2 rounded-full cursor-pointer transition-all ${
                  i === activeIndex
                    ? "bg-[#187BAE] w-8"
                    : "bg-[#d5d7da] w-2 hover:bg-[#9ac7dd]"
                }`}
                onClick={() => goToSlide(i)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                layout
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Who It's For Section ───
function WhoItsForSection() {
  const features = [
    { icon: Building2, badgeColor: "#187BAE", title: "Large Enterprises", text: "Unify data across departments, clouds, and legacy systems — without migration or duplication." },
    { icon: BarChart3, badgeColor: "#6366f1", title: "Business Analysts", text: "Access governed, real-time data directly from your BI tools — no tickets, no waiting." },
    { icon: Layers, badgeColor: "#f59e0b", title: "Digital & Product Teams", text: "Ship data-driven features faster with instant, API-ready access to any internal dataset." },
    { icon: Sparkles, badgeColor: "#10b981", title: "AI & Advanced Analytics", text: "Feed ML pipelines and LLMs with clean, governed data across every source — in real time." },
    { icon: ShieldCheck, badgeColor: "#ef4444", title: "Audit & Regulatory Teams", text: "Full query-level audit trails, data lineage, and policy enforcement — built in, not bolted on." },
  ];

  return (
    <section id="who-its-for" className="bg-white py-24 overflow-hidden scroll-mt-24">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="pt-16" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — heading */}
          <AnimatedSection>
            <p className="font-['DM_Sans',sans-serif] font-semibold text-[13px] tracking-[1px] uppercase text-[#187BAE] mb-5">
              WHO IT&apos;S FOR
            </p>
            <h2 className="font-['Host_Grotesk',sans-serif] font-semibold text-[32px] md:text-[44px] leading-[1.15] tracking-[-0.88px] text-[#181d27]">
              Built for teams that
              <span className="text-[#187BAE]"> demand trust</span> in their data
            </h2>
          </AnimatedSection>

          {/* Right — feature list */}
          <div className="flex flex-col gap-3">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <AnimatedSection key={i} delay={i * 0.08}>
                  <motion.div
                    className="group flex items-start gap-5 p-5 rounded-xl cursor-default hover:bg-[#f8fafc] transition-colors duration-300"
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-[#187BAE]/8 border border-[#187BAE]/15"
                    >
                      <Icon size={22} className="text-[#187BAE]" />
                    </div>
                    <div className="pt-1">
                      <h3 className="font-['Host_Grotesk',sans-serif] font-semibold text-[18px] text-[#181d27] mb-1">
                        {feature.title}
                      </h3>
                      <p className="font-['DM_Sans',sans-serif] text-[15px] leading-[1.6] text-[#535862]">
                        {feature.text}
                      </p>
                    </div>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CTA Section ───
function CTASection({ openTrialModal }: { openTrialModal: () => void }) {
  return (
    <section className="relative py-16 z-10">
      <div className="max-w-[1280px] mx-auto px-8">
        <motion.div
          className="rounded-2xl bg-[#f9fafb] border border-[#e9eaeb] px-10 md:px-16 py-12 md:py-14 flex flex-col md:flex-row items-center justify-between gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex-1">
            <h2 className="font-['Host_Grotesk',sans-serif] font-semibold text-[24px] md:text-[30px] leading-[1.25] tracking-[-0.5px] text-[#181d27] mb-2">
              Unify your data. Eliminate silos.
            </h2>
            <p className="font-['DM_Sans',sans-serif] text-[16px] leading-[1.6] text-[#535862]">
              Deploy VDAL&apos;s virtual data access layer in minutes — no ETL, no data copies.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <motion.button
              className="px-5 py-2.5 rounded-lg bg-white text-[#414651] font-['DM_Sans',sans-serif] font-semibold text-[15px] border border-[#d5d7da] shadow-sm cursor-pointer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={openTrialModal}
            >
              Book a Demo
            </motion.button>
            <motion.button
              className="px-5 py-2.5 rounded-lg bg-[#187BAE] text-white font-['DM_Sans',sans-serif] font-semibold text-[15px] shadow-sm hover:bg-[#13628b] transition-colors cursor-pointer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={openTrialModal}
            >
              Try For Free
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer ───
function Footer() {
  const navItems = [
    { label: "Architecture", href: "#architecture" },
    { label: "About", href: "#about" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Features", href: "#features" },
    { label: "Case Study", href: "#case-study" },
    { label: "Who It's For", href: "#who-its-for" },
  ];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#f8fafb] border-t border-[#e5e7eb] py-10">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          {/* Brand */}
          <VdalLogo color="#187BAE" textColor="#181d27" />

          {/* Nav links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className="font-['DM_Sans',sans-serif] text-[14px] text-[#535862] hover:text-[#187BAE] transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {[
              <svg key="li" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>,
              <svg key="tw" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>,
              <svg key="gh" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>,
            ].map((icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-lg bg-white border border-[#e5e7eb] flex items-center justify-center text-[#717680] hover:text-[#187BAE] hover:border-[#187BAE]/30 transition-colors duration-200"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#e5e7eb] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-['DM_Sans',sans-serif] text-[13px] text-[#717680]">
            © 2026 VDAL. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((item) => (
              <a
                key={item}
                href="#"
                className="font-['DM_Sans',sans-serif] text-[13px] text-[#717680] hover:text-[#187BAE] transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Divider ───
function SectionDivider() {
  return (
    <div className="flex justify-center">
      <div className="w-full max-w-[1280px] px-8">
        <div className="h-px bg-[#e9eaeb]" />
      </div>
    </div>
  );
}

// ─── Main App ───
export default function App() {
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", company: "" });

  const openTrialModal = () => { setTrialModalOpen(true); setFormSubmitted(false); setFormData({ name: "", email: "", company: "" }); };

  return (
    <div className="bg-white min-h-screen w-full" style={{ overflowX: "clip" }}>
      <Header trialModalOpen={trialModalOpen} setTrialModalOpen={setTrialModalOpen} formSubmitted={formSubmitted} setFormSubmitted={setFormSubmitted} formData={formData} setFormData={setFormData} openTrialModal={openTrialModal} />
      <HeroSection />
      <SectionDivider />
      <SocialProofSection />
      <SectionDivider />
      <ArchitectureSection />
      <AnalyticsFeaturesSection />
      <HowItWorksSection />
      <MetricsSection />
      <FeaturesBuiltSection />
      <EnterpriseUseCasesSection />
      <TestimonialSection />
      <WhoItsForSection />
      <CTASection openTrialModal={openTrialModal} />
      <Footer />
    </div>
  );
}