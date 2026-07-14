"use client";

import React, { useState, useEffect } from "react";
import { portfolioData } from "@/data/portfolio";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Mail,
  Phone,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Code2,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Send,
  Sparkles,
  Download,
  Terminal,
  Globe,
  Database,
  Palette,
  CheckCircle2,
  Settings,
  Target,
  User,
  AlertCircle
} from "lucide-react";

// Brand icons inline SVGs
const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// Zod Schema for Contact Form validation
const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  subject: z.string().min(3, { message: "Subject must be at least 3 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Home() {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const { personal, skills, education, projects, experience } = portfolioData;

  // React Hook Form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  // Track scroll position to update navbar progress and active sections
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      const sections = ["hero", "about", "skills", "experience", "projects", "education", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const onSubmit = (data: ContactFormData) => {
    setIsSubmitting(true);
    
    // Create mailto prefill string
    const emailBody = `Hi Nehal,\n\n${data.message}\n\nBest regards,\n${data.name}\nContact: ${data.email}`;
    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(emailBody)}`;
    
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      reset();
      
      // Trigger the local mail client prefilled compose window
      window.location.href = mailtoUrl;

      setTimeout(() => setSubmitStatus("idle"), 5000);
    }, 1200);
  };

  // Helper to map skill categories to icons
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "languages":
        return <Terminal className="w-5 h-5 text-indigo-400" />;
      case "frameworks":
        return <Code2 className="w-5 h-5 text-violet-400" />;
      case "styling":
        return <Palette className="w-5 h-5 text-fuchsia-400" />;
      case "database & backend services":
        return <Database className="w-5 h-5 text-emerald-400" />;
      case "developer tools":
        return <Settings className="w-5 h-5 text-pink-400" />;
      case "practices":
        return <Target className="w-5 h-5 text-cyan-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-indigo-400" />;
    }
  };

  // Motion variants for stagger anims
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const }
    }
  };

  return (
    <div className="relative min-h-screen selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Background radial overlays */}
      <div className="fixed inset-0 -z-10 bg-slate-950 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none animate-pulse duration-[8000ms]"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-violet-600/10 blur-[150px] pointer-events-none animate-pulse duration-[10000ms]"></div>
        <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] rounded-full bg-fuchsia-500/5 blur-[120px] pointer-events-none"></div>
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20"></div>
      </div>

      {/* Top scroll progress indicator */}
      <div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 z-50 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      {/* Sticky Header Navigation */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-slate-950/85 backdrop-blur-md border-b border-slate-900/60">
        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => scrollToSection("hero")} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center font-bold text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
              NS
            </div>
            <span className="font-semibold text-lg tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent group-hover:to-white transition-all duration-300">
              {personal.name}
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {["about", "skills", "experience", "projects", "education", "contact"].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`text-sm font-medium tracking-wide capitalize transition-colors duration-300 hover:text-indigo-400 relative ${
                  activeSection === section ? "text-indigo-400 font-semibold" : "text-slate-400"
                }`}
              >
                {section}
                {activeSection === section && (
                  <motion.div 
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-[21px] left-0 right-0 h-[2px] bg-indigo-500"
                  />
                )}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection("contact")}
              className="px-4 py-2 text-xs font-semibold tracking-wider uppercase rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-950 transition-all duration-300 text-indigo-300 hover:text-white"
            >
              Let's Talk
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden absolute top-16 left-0 right-0 bg-slate-950/95 border-b border-slate-900 backdrop-blur-xl overflow-hidden"
            >
              <div className="flex flex-col gap-5 px-6 py-8">
                {["about", "skills", "experience", "projects", "education", "contact"].map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`text-left text-base font-medium capitalize py-1 border-l-2 pl-4 transition-all ${
                      activeSection === section 
                        ? "text-indigo-400 border-indigo-500 font-semibold bg-indigo-500/5" 
                        : "text-slate-400 border-transparent"
                    }`}
                  >
                    {section}
                  </button>
                ))}
                <button 
                  onClick={() => scrollToSection("contact")}
                  className="mt-2 w-full py-3 text-center text-sm font-semibold rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white hover:from-indigo-600 hover:to-violet-700 transition-all shadow-lg"
                >
                  Get In Touch
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content Sections */}
      <main className="max-w-7xl mx-auto px-6 pt-24 pb-20">
        
        {/* Section 1: HERO */}
        <section 
          id="hero" 
          className="min-h-[85vh] flex flex-col justify-center items-center md:items-start py-12 md:py-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center md:items-start"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Available for Hire</span>
            </div>

            {/* Name Heading */}
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tight text-center md:text-left leading-[1.1] mb-6">
              <span className="block text-slate-100 mb-2">Hi, I'm</span>
              <span className="block bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                {personal.name}
              </span>
            </h1>

            {/* Job Title */}
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-indigo-300/80 mb-6 text-center md:text-left">
              {personal.title}
            </h2>

            {/* Short Tagline */}
            <p className="max-w-xl text-slate-400 text-base sm:text-lg leading-relaxed text-center md:text-left mb-10">
              {personal.sub_title} Crafting highly interactive, performant frontend user experiences and responsive designs.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
              <button
                onClick={() => scrollToSection("projects")}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-sm hover:from-indigo-600 hover:to-violet-700 transition-all duration-300 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 flex items-center justify-center gap-2 group"
              >
                <span>View Portfolio</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              {/* PDF Download Button */}
              <a
                href="/resume.pdf"
                download="Nehal_Shetty_Resume.pdf"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 text-indigo-400" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Buttons */}
            <div className="flex items-center gap-6 mt-12 sm:mt-16">
              <motion.a 
                whileHover={{ y: -4, scale: 1.05 }}
                href={personal.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-900 transition-all duration-300"
                title="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </motion.a>
              <motion.a 
                whileHover={{ y: -4, scale: 1.05 }}
                href={personal.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-900 transition-all duration-300"
                title="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5" />
              </motion.a>
              <motion.a 
                whileHover={{ y: -4, scale: 1.05 }}
                href={`mailto:${personal.email}`} 
                className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-900 transition-all duration-300"
                title="Email"
              >
                <Mail className="w-5 h-5" />
              </motion.a>
              <motion.a 
                whileHover={{ y: -4, scale: 1.05 }}
                href={`tel:${personal.phone}`} 
                className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-900 transition-all duration-300"
                title="Phone"
              >
                <Phone className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
        </section>

        {/* Section 2: ABOUT */}
        <section id="about" className="py-20 border-t border-slate-900/60">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-8 h-[2px] bg-indigo-500"></span>
              <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Background</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100">About Me</h2>
          </div>

          <div className="p-8 rounded-2xl bg-slate-900/20 border border-slate-900 flex flex-col md:flex-row items-center gap-8 shadow-xl">
            <div className="p-4 rounded-full bg-slate-950 border border-slate-800 text-indigo-400 shadow-inner">
              <User className="w-16 h-16" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-200 mb-3">Mechanical Engineer Turned Web Developer</h3>
              <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
                {personal.bio}
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: SKILLS */}
        <section id="skills" className="py-20 border-t border-slate-900/60">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-8 h-[2px] bg-indigo-500"></span>
              <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Expertise</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100">Technical Skills</h2>
          </div>

          {/* Grid of skill categories */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {skills.map((categoryObj, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="p-6 rounded-2xl bg-slate-900/30 border border-slate-900 hover:border-slate-800 hover:bg-slate-900/50 backdrop-blur-md transition-all duration-300 group shadow-md"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 group-hover:border-indigo-500/20 group-hover:bg-indigo-500/5 transition-all">
                    {getCategoryIcon(categoryObj.category)}
                  </div>
                  <h3 className="font-bold text-slate-200 group-hover:text-white transition-colors">
                    {categoryObj.category}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {categoryObj.items.map((skill, sIdx) => (
                    <span 
                      key={sIdx}
                      className="px-3 py-1.5 text-xs rounded-lg bg-slate-950 border border-slate-900 text-slate-400 hover:text-slate-200 hover:border-slate-700/60 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Section 4: EXPERIENCE */}
        <section id="experience" className="py-20 border-t border-slate-900/60">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-8 h-[2px] bg-indigo-500"></span>
              <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Journey</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100">Work Experience</h2>
          </div>

          {/* Experience timeline */}
          <div className="relative border-l border-slate-900 pl-6 sm:pl-8 ml-4 flex flex-col gap-12">
            {experience.map((job, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative group"
              >
                {/* Timeline node */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-indigo-500 flex items-center justify-center group-hover:scale-125 group-hover:bg-indigo-400 transition-all duration-300 shadow-md shadow-indigo-500/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-950"></div>
                </div>

                <div className="p-6 rounded-2xl bg-slate-900/20 border border-slate-900/60 hover:border-slate-800 hover:bg-slate-900/40 transition-all duration-300">
                  
                  {/* Job Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-200 group-hover:text-white transition-colors">
                        {job.role}
                      </h3>
                      <p className="text-sm font-semibold text-indigo-400/90 mt-0.5">
                        {job.company}
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="inline-block px-3 py-1 rounded-full bg-slate-950 border border-slate-900 text-xs text-slate-400 font-medium">
                        {job.duration}
                      </span>
                      <p className="text-[11px] text-slate-500 mt-1">
                        {job.location}
                      </p>
                    </div>
                  </div>

                  {/* Job bullets */}
                  <ul className="space-y-3">
                    {job.description.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3 text-slate-400 text-sm leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-indigo-500/70 mt-0.5 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 5: PROJECTS */}
        <section id="projects" className="py-20 border-t border-slate-900/60">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-8 h-[2px] bg-indigo-500"></span>
              <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100">Featured Projects</h2>
          </div>

          {/* Grid of project cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col h-full rounded-2xl bg-slate-900/20 border border-slate-900 hover:border-slate-800 hover:bg-slate-900/40 backdrop-blur-md overflow-hidden transition-all duration-300 group shadow-lg"
              >
                
                {/* Visual Header / Glow */}
                <div className="h-40 bg-gradient-to-br from-indigo-900/20 via-slate-950 to-violet-900/20 border-b border-slate-900 flex items-center justify-center relative p-6">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
                  
                  {/* Decorative Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:text-white transition-all shadow-md">
                    {project.title.toLowerCase().includes("chat") ? (
                      <Globe className="w-6 h-6" />
                    ) : project.title.toLowerCase().includes("ide") || project.title.toLowerCase().includes("deck") ? (
                      <Terminal className="w-6 h-6" />
                    ) : (
                      <FolderGit2 className="w-6 h-6" />
                    )}
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-slate-200 group-hover:text-white transition-colors mb-1">
                      {project.title}
                    </h3>
                    {project.tagline && (
                      <p className="text-xs text-indigo-400/90 font-medium">
                        {project.tagline}
                      </p>
                    )}
                  </div>

                  {/* Bullet description */}
                  <div className="text-slate-400 text-xs space-y-2 mb-6 flex-1">
                    {project.description.slice(0, 2).map((bullet, bIdx) => (
                      <p key={bIdx} className="line-clamp-3 leading-relaxed">
                        • {bullet}
                      </p>
                    ))}
                  </div>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.map((tech, tIdx) => (
                      <span 
                        key={tIdx}
                        className="px-2.5 py-1 text-[10px] font-semibold rounded bg-slate-950 border border-slate-900 text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4 mt-auto">
                    {project.github && project.github !== "#" && (
                      <a 
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold text-slate-300 bg-slate-950 hover:bg-slate-900 border border-slate-900 hover:border-slate-800 rounded-xl transition-all"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.live && project.live !== "#" && project.live !== "" && (
                      <a 
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 rounded-xl transition-all shadow-md"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 6: EDUCATION */}
        <section id="education" className="py-20 border-t border-slate-900/60">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-8 h-[2px] bg-indigo-500"></span>
              <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Academics</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100">Education</h2>
          </div>

          {/* Cards for education list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {education.map((edu, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="p-6 rounded-2xl bg-slate-900/30 border border-slate-900 hover:border-slate-800 hover:bg-slate-900/40 transition-all duration-300 flex gap-5 items-start group shadow-md"
              >
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-indigo-400 group-hover:bg-indigo-500/5 group-hover:border-indigo-500/20 transition-all shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                
                <div>
                  <span className="text-xs font-semibold text-indigo-400/90 block mb-1">
                    {edu.duration}
                  </span>
                  <h3 className="text-lg font-bold text-slate-200 group-hover:text-white transition-colors mb-1.5">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-slate-400">
                    {edu.school}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {edu.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 7: CONTACT */}
        <section id="contact" className="py-20 border-t border-slate-900/60">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-8 h-[2px] bg-indigo-500"></span>
              <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Dialogue</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100">Get In Touch</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            
            {/* Contact Details Column */}
            <div className="lg:col-span-2 flex flex-col justify-between gap-10">
              <div>
                <h3 className="text-xl font-bold text-slate-200 mb-4">
                  Let's create something together!
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  Whether you're looking to build a scalable web application, integrate secure payments, design database architectures, or simply bounce ideas around - I'm always open to talking.
                </p>

                <div className="space-y-6">
                  {/* Email Link */}
                  <motion.a 
                    whileHover={{ x: 5 }}
                    href={`mailto:${personal.email}`}
                    className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/40 border border-slate-900/80 hover:border-slate-800 hover:bg-slate-900/60 transition-all group"
                  >
                    <div className="p-3 rounded-lg bg-slate-950 text-indigo-400 group-hover:text-white transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Email Me</span>
                      <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">
                        {personal.email}
                      </span>
                    </div>
                  </motion.a>

                  {/* LinkedIn Link */}
                  <motion.a 
                    whileHover={{ x: 5 }}
                    href={personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/40 border border-slate-900/80 hover:border-slate-800 hover:bg-slate-900/60 transition-all group"
                  >
                    <div className="p-3 rounded-lg bg-slate-950 text-indigo-400 group-hover:text-white transition-colors">
                      <LinkedinIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Let's Connect</span>
                      <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">
                        {personal.linkedin_username}
                      </span>
                    </div>
                  </motion.a>

                  {/* Phone Link */}
                  <motion.a 
                    whileHover={{ x: 5 }}
                    href={`tel:${personal.phone}`}
                    className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/40 border border-slate-900/80 hover:border-slate-800 hover:bg-slate-900/60 transition-all group"
                  >
                    <div className="p-3 rounded-lg bg-slate-950 text-indigo-400 group-hover:text-white transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Call Me</span>
                      <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">
                        +{personal.phone}
                      </span>
                    </div>
                  </motion.a>
                </div>
              </div>

              <div className="text-slate-500 text-xs border-t border-slate-900/85 pt-6">
                Located in Surat, Gujarat, India. Open to both remote roles and hybrid/on-site settings.
              </div>
            </div>

            {/* React Hook Form + Zod Form Column */}
            <div className="lg:col-span-3">
              <form 
                onSubmit={handleSubmit(onSubmit)}
                className="p-6 sm:p-8 rounded-2xl bg-slate-900/30 border border-slate-900 backdrop-blur-md space-y-6 shadow-xl"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input 
                      type="text" 
                      id="name"
                      placeholder="John Doe"
                      {...register("name")}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950 border ${
                        errors.name ? "border-rose-500/50 focus:border-rose-500" : "border-slate-900 focus:border-indigo-500"
                      } transition-all text-slate-100 text-sm placeholder-slate-600 outline-none`}
                    />
                    {errors.name && (
                      <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.name.message}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input 
                      type="email" 
                      id="email"
                      placeholder="johndoe@example.com"
                      {...register("email")}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950 border ${
                        errors.email ? "border-rose-500/50 focus:border-rose-500" : "border-slate-900 focus:border-indigo-500"
                      } transition-all text-slate-100 text-sm placeholder-slate-600 outline-none`}
                    />
                    {errors.email && (
                      <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.email.message}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Subject *
                  </label>
                  <input 
                    type="text" 
                    id="subject"
                    placeholder="Collaboration Opportunity"
                    {...register("subject")}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-950 border ${
                      errors.subject ? "border-rose-500/50 focus:border-rose-500" : "border-slate-900 focus:border-indigo-500"
                    } transition-all text-slate-100 text-sm placeholder-slate-600 outline-none`}
                  />
                  {errors.subject && (
                    <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.subject.message}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Message *
                  </label>
                  <textarea 
                    id="message"
                    rows={5}
                    placeholder="Write your message here..."
                    {...register("message")}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-950 border ${
                      errors.message ? "border-rose-500/50 focus:border-rose-500" : "border-slate-900 focus:border-indigo-500"
                    } transition-all text-slate-100 text-sm placeholder-slate-600 outline-none resize-none`}
                  ></textarea>
                  {errors.message && (
                    <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.message.message}</span>
                    </p>
                  )}
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-sm hover:from-indigo-600 hover:to-violet-700 transition-all duration-300 shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {/* Status messages */}
                {submitStatus === "success" && (
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium text-center">
                    Thank you! Your email client has been triggered to send the message.
                  </div>
                )}
              </form>
            </div>

          </div>
        </section>

      </main>

      {/* Footer Section */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center font-bold text-white shadow-md">
              NS
            </div>
            <span className="font-semibold text-slate-300 text-sm">
              {personal.name}
            </span>
          </div>

          <p className="text-xs text-slate-500 text-center">
            &copy; {new Date().getFullYear()} Nehal Shetty. All rights reserved. Designed and developed with Next.js & Tailwind.
          </p>

          <div className="flex items-center gap-5">
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
              <GithubIcon className="w-4 h-4" />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
