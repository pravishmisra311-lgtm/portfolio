import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  Code,
  Cpu,
  Mail,
  Github,
  Linkedin,
  ChevronDown,
  BookOpen,
  Layers,
  Download,
  ExternalLink,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  Sun,
  Moon,
  ChevronUp,
  FileText,
  Phone,
  User,
  CheckCircle,
  Menu,
  X,
  Send,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

// Animations config
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function Home() {
  const { toast } = useToast();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Form state
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize theme and event listeners
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    }

    const handleScroll = () => {
      // Scroll Progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.pageYOffset / totalHeight) * 100 : 0;
      setScrollProgress(progress);

      // Back to Top Visibility
      setShowBackToTop(window.pageYOffset > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
      toast({
        title: "Light Mode Activated",
        description: "Switched to monochrome light theme."
      });
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
      toast({
        title: "Dark Mode Activated",
        description: "Switched to monochrome dark theme."
      });
    }
  };

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all the contact form fields.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent!",
        description: "Thank you, Pravish will get back to you shortly."
      });
      setFormName("");
      setFormEmail("");
      setFormMessage("");
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground transition-colors duration-300 relative overflow-x-hidden font-sans">
      
      {/* Scroll Progress Bar (Pure Monochrome) */}
      <div 
        className="fixed top-0 left-0 right-0 h-[4px] bg-foreground z-[60] origin-left transition-transform duration-100" 
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
      />

      {/* Sticky Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button 
            onClick={() => scrollTo("hero")} 
            className="font-serif font-extrabold text-xl tracking-tight text-foreground hover:opacity-85 transition-opacity"
          >
            Pravish Misra
          </button>
          
          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {["About", "Skills", "Internship", "Education", "Projects", "Profiles", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {item}
              </button>
            ))}
            
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="text-muted-foreground hover:text-foreground rounded-full"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </Button>
          </div>

          {/* Mobile Header Buttons */}
          <div className="flex md:hidden items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="text-muted-foreground hover:text-foreground rounded-full"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-muted-foreground hover:text-foreground"
              aria-label="Open Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-md flex flex-col justify-center items-center md:hidden border-l border-border"
          >
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-5 right-5 text-muted-foreground hover:text-foreground"
            >
              <X size={24} />
            </button>
            
            <div className="flex flex-col items-center space-y-6 text-xl font-bold">
              {["About", "Skills", "Internship", "Education", "Projects", "Profiles", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="text-muted-foreground hover:text-foreground transition-colors py-2"
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-16">
        
        {/* HERO SECTION */}
        <section id="hero" className="min-h-[calc(100vh-4rem)] flex items-center px-6 py-12 md:py-20 border-b border-border bg-background">
          <div className="max-w-6xl mx-auto w-full">
            <div className="grid md:grid-cols-[1.4fr_1fr] gap-12 items-center">
              
              {/* Left Column: Summary and Actions */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="space-y-6 order-2 md:order-1"
              >
                {/* Available Badge (Monochrome) */}
                <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 bg-secondary border border-border text-foreground rounded-full text-xs font-mono font-medium tracking-wide">
                  <span className="h-2 w-2 rounded-full bg-foreground"></span>
                  Available for Internships & Full-Time Roles
                </motion.div>

                {/* Location Badge (Monochrome) */}
                <motion.div variants={fadeInUp} className="flex items-center gap-2 text-muted-foreground text-xs font-mono font-medium tracking-wide mt-2">
                  <MapPin size={14} className="text-foreground" /> Lucknow, Uttar Pradesh, India
                </motion.div>

                {/* Name */}
                <motion.h1
                  variants={fadeInUp}
                  className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight text-foreground"
                >
                  Pravish Misra
                </motion.h1>

                {/* Professional Title */}
                <motion.h2
                  variants={fadeInUp}
                  className="text-xl md:text-2xl font-semibold text-foreground tracking-wide"
                >
                  Frontend Software Development & AI Enthusiast
                </motion.h2>

                {/* Professional Summary */}
                <motion.p 
                  variants={fadeInUp} 
                  className="max-w-xl text-base text-muted-foreground leading-relaxed font-normal"
                >
                  Final-year Computer Science Engineering student passionate about Full Stack Development, Artificial Intelligence, and Software Engineering. Skilled in Java, Python, JavaScript, and modern web technologies. Actively seeking Software Development Engineer and Full Stack Development opportunities.
                </motion.p>

                {/* Actions Grid */}
                <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row flex-wrap gap-3 pt-4">
                  <Button
                    onClick={() => window.open("/resume.pdf", "_blank")}
                    className="bg-primary text-primary-foreground hover:opacity-90 font-medium px-6 py-5 rounded-md text-sm tracking-wide flex items-center gap-2 border border-primary"
                  >
                    Download Resume <Download size={16} />
                  </Button>
                  <Button
                    onClick={() => scrollTo("projects")}
                    variant="outline"
                    className="border-foreground text-foreground hover:bg-secondary font-medium px-6 py-5 rounded-md text-sm tracking-wide"
                  >
                    View Projects
                  </Button>
                  <Button
                    onClick={() => scrollTo("contact")}
                    variant="outline"
                    className="border-border hover:bg-secondary font-medium px-6 py-5 rounded-md text-sm tracking-wide"
                  >
                    Contact Me
                  </Button>
                </motion.div>

                {/* Social Icon Links */}
                <motion.div variants={fadeInUp} className="flex items-center gap-3 pt-2">
                  <Button
                    onClick={() => window.open("https://github.com/pravishmisra311-lgtm", "_blank")}
                    variant="ghost"
                    size="icon"
                    className="w-10 h-10 rounded-full hover:bg-secondary border border-border"
                    aria-label="GitHub"
                  >
                    <Github size={18} />
                  </Button>
                  <Button
                    onClick={() => window.open("https://www.linkedin.com/in/pravish-misra-2b9a322a7?utm_source=share_via&utm_content=profile&utm_medium=member_android", "_blank")}
                    variant="ghost"
                    size="icon"
                    className="w-10 h-10 rounded-full hover:bg-secondary border border-border"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </Button>
                  <Button
                    onClick={() => window.open("mailto:pravishmisra11a@gmail.com")}
                    variant="ghost"
                    size="icon"
                    className="w-10 h-10 rounded-full hover:bg-secondary border border-border"
                    aria-label="Email"
                  >
                    <Mail size={18} />
                  </Button>
                </motion.div>
              </motion.div>

              {/* Right Column: Photo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="order-1 md:order-2 flex justify-center"
              >
                <div className="relative group w-64 h-64 md:w-80 md:h-80 select-none">
                  {/* Outer Subtle Border Shadow */}
                  <div className="absolute -inset-2 rounded-xl bg-foreground opacity-5 group-hover:opacity-10 blur-sm transition duration-500 pointer-events-none" />
                  
                  {/* Decorative Frame */}
                  <div className="absolute -inset-1 rounded-xl border border-border group-hover:border-foreground/30 transition duration-300 pointer-events-none" />
                  
                  {/* Photo Container */}
                  <div className="w-full h-full border border-border rounded-xl overflow-hidden bg-card transition duration-500 group-hover:border-foreground shadow-sm">
                    <img
                      src="/profile.jpg"
                      alt="Pravish Misra"
                      className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-100"
                    />
                  </div>
                </div>
              </motion.div>
              
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-20 px-6 border-b border-border">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12"
            >
              {/* Section Header */}
              <div className="text-center md:text-left">
                <span className="font-mono text-xs tracking-widest text-foreground uppercase font-semibold">01 / About Me</span>
                <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2">Professional Biography</h3>
              </div>

              <div className="grid md:grid-cols-[1.5fr_1fr] gap-12 items-start">
                {/* Bio & Details Grid */}
                <div className="space-y-6">
                  <motion.p variants={fadeInUp} className="text-base text-muted-foreground leading-relaxed">
                    Final year Computer science student with strong interest in Frontend devlopment ,Artificial Intelligence and software engineering.Skilled in java,python,html,css and javascript.Passionate about building scalable applications and learning modern technologies.
                  </motion.p>
                  
                  {/* Pillars Grid */}
                  <div className="grid sm:grid-cols-2 gap-4 mt-6">
                    <Card className="border border-border bg-card">
                      <CardHeader className="p-4 pb-2">
                        <CardTitle className="text-sm font-semibold flex items-center gap-2">
                          <Sparkles size={16} className="text-foreground" /> Career Objective
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0 text-xs text-muted-foreground leading-relaxed">
                        To launch my professional SDE journey by contributing to clean, accessible code architectures and engineering high-impact user experiences.
                      </CardContent>
                    </Card>

                    <Card className="border border-border bg-card">
                      <CardHeader className="p-4 pb-2">
                        <CardTitle className="text-sm font-semibold flex items-center gap-2">
                          <Cpu size={16} className="text-foreground" /> Technical Interests
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0 text-xs text-muted-foreground leading-relaxed">
                        Focused on client-side state optimization, full stack python architectures, machine learning APIs, and clean design patterns.
                      </CardContent>
                    </Card>

                    <Card className="border border-border bg-card">
                      <CardHeader className="p-4 pb-2">
                        <CardTitle className="text-sm font-semibold flex items-center gap-2">
                          <Code size={16} className="text-foreground" /> Problem-Solving
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0 text-xs text-muted-foreground leading-relaxed">
                        Enjoys breaking down DSA questions, analyzing algorithmic complexity, and writing structured, readable code solutions.
                      </CardContent>
                    </Card>

                    <Card className="border border-border bg-card">
                      <CardHeader className="p-4 pb-2">
                        <CardTitle className="text-sm font-semibold flex items-center gap-2">
                          <BookOpen size={16} className="text-foreground" /> Learning Goals
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0 text-xs text-muted-foreground leading-relaxed">
                        Actively mastering the React ecosystem deeper, TypeScript, backend API servers, and integrating AI microservices into standard web architectures.
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Highlights Card */}
                <motion.div variants={fadeInUp}>
                  <Card className="border border-border bg-card shadow-sm sticky top-24 overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-foreground" />
                    <CardHeader className="p-6">
                      <CardTitle className="text-lg font-bold flex items-center gap-2">
                        <Award size={18} className="text-foreground" /> Quick Highlights
                      </CardTitle>
                      <CardDescription className="text-xs">Stats at a glance for recruitment screening.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 pt-0 space-y-4 font-mono text-sm">
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="text-muted-foreground">Years of Study:</span>
                        <span className="font-semibold text-foreground">4 Years (BTech CSE)</span>
                      </div>
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="text-muted-foreground">Internships:</span>
                        <span className="font-semibold text-foreground">1 Completed</span>
                      </div>
                      <div className="flex justify-between pb-1">
                        <span className="text-muted-foreground">DSA Problems Solved:</span>
                        <span className="font-semibold text-foreground">150+ Problems</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

            </motion.div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-20 px-6 bg-background border-b border-border">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12"
            >
              {/* Section Header */}
              <div className="text-center md:text-left">
                <span className="font-mono text-xs tracking-widest text-foreground uppercase font-semibold">02 / Technical Skills</span>
                <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2">Expertise Grid</h3>
              </div>

              {/* Skills Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Languages */}
                <motion.div variants={fadeInUp}>
                  <Card className="h-full border border-border hover:border-foreground hover:shadow-sm transition-all duration-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base font-bold flex items-center gap-2">
                        <Code size={18} className="text-foreground" /> Programming Languages
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-2">
                      {["Java", "JavaScript", "Python"].map((skill) => (
                        <Badge key={skill} variant="secondary" className="px-3 py-1 font-mono text-xs bg-secondary border border-border text-foreground">{skill}</Badge>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Frontend */}
                <motion.div variants={fadeInUp}>
                  <Card className="h-full border border-border hover:border-foreground hover:shadow-sm transition-all duration-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base font-bold flex items-center gap-2">
                        <Layers size={18} className="text-foreground" /> Frontend Dev
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-2">
                      {["HTML", "CSS", "JavaScript", "React"].map((skill) => (
                        <Badge key={skill} variant="secondary" className="px-3 py-1 font-mono text-xs bg-secondary border border-border text-foreground">{skill}</Badge>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Core CS */}
                <motion.div variants={fadeInUp}>
                  <Card className="h-full border border-border hover:border-foreground hover:shadow-sm transition-all duration-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base font-bold flex items-center gap-2">
                        <BookOpen size={18} className="text-foreground" /> Core CS Subjects
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-2">
                      {["Data Structures", "Algorithms", "DBMS", "Operating Systems", "Computer Networks", "OOP"].map((skill) => (
                        <Badge key={skill} variant="secondary" className="px-3 py-1 font-mono text-xs bg-secondary border border-border text-foreground">{skill}</Badge>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>



              </div>

            </motion.div>
          </div>
        </section>

        {/* INTERNSHIP SECTION */}
        <section id="internship" className="py-20 px-6 border-b border-border">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12"
            >
              {/* Section Header */}
              <div className="text-center md:text-left">
                <span className="font-mono text-xs tracking-widest text-foreground uppercase font-semibold">03 / Experience</span>
                <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2">Professional Internships</h3>
              </div>

              {/* Internship Card */}
              <motion.div variants={fadeInUp}>
                <Card className="border border-border bg-card shadow-sm hover:border-foreground transition-colors duration-300 relative overflow-hidden">
                  <div className="absolute top-0 bottom-0 left-0 w-[4px] bg-foreground" />
                  <CardHeader className="p-6 md:p-8">
                    <div className="inline-flex items-center gap-1.5 text-xs text-foreground font-mono font-semibold uppercase tracking-wider mb-2">
                      <Briefcase size={12} /> Internship Completed
                    </div>
                    <CardTitle className="text-2xl font-extrabold text-foreground">Full Stack Python Intern</CardTitle>
                    <CardDescription className="text-sm font-medium text-foreground/80 mt-1">
                      SRDT (SRMCEM), Lucknow, India
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="px-6 md:px-8 pb-6 space-y-4">
                    <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground leading-relaxed pl-1">
                      <li>Collaborated in building Python server backends, implementing responsive dynamic layouts and dynamic server templates for clean page presentation.</li>
                      <li>Utilized SQL databases, focusing on table design schema, optimization of backend controllers, and writing complex database queries.</li>
                      <li>Participated in daily status standups, version control staging via Git, and code reviews, ensuring optimal delivery of product mockups.</li>
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>

            </motion.div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="py-20 px-6 bg-background border-b border-border">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12"
            >
              {/* Section Header */}
              <div className="text-center md:text-left">
                <span className="font-mono text-xs tracking-widest text-foreground uppercase font-semibold">04 / Education</span>
                <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2">Academic Timeline</h3>
              </div>

              {/* Timeline Container */}
              <div className="relative pl-6 border-l-2 border-border space-y-8 max-w-3xl mx-auto md:mx-0">
                
                {/* Timeline Item 1: BTech */}
                <motion.div variants={fadeInUp} className="relative">
                  {/* Bullet Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-foreground border-4 border-background group-hover:scale-125 transition-transform" />
                  <Card className="border border-border bg-card shadow-sm hover:border-foreground transition-all">
                    <CardHeader className="p-5 pb-3 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <CardTitle className="text-lg font-bold">BTech in Computer Science Engineering</CardTitle>
                        <CardDescription className="text-sm font-medium text-foreground/85 mt-1">
                          Shri Ramswaroop Memorial College of Engineering and Management (AKTU)
                        </CardDescription>
                      </div>
                      <div className="text-left sm:text-right">
                        <Badge variant="outline" className="font-mono text-xs bg-secondary border border-border text-foreground">2023 – 2027 (Expected)</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-5 pt-0 font-mono text-xs text-muted-foreground space-y-1">
                      <div><span className="font-semibold text-foreground">CGPA:</span> 7.2 / 10</div>
                      <div><span className="font-semibold text-foreground">Location:</span> Lucknow, Uttar Pradesh, India</div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Timeline Item 2: Class 12 */}
                <motion.div variants={fadeInUp} className="relative">
                  {/* Bullet Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-foreground border-4 border-background" />
                  <Card className="border border-border bg-card shadow-sm hover:border-foreground transition-all">
                    <CardHeader className="p-5 pb-3 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <CardTitle className="text-lg font-bold">Higher Secondary (Class XII)</CardTitle>
                        <CardDescription className="text-sm font-medium text-foreground/85 mt-1">
                          St. Joseph Inter College (ISC Board)
                        </CardDescription>
                      </div>
                      <div className="text-left sm:text-right">
                        <Badge variant="outline" className="font-mono text-xs bg-secondary border border-border text-foreground">2021 Passed</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-5 pt-0 font-mono text-xs text-muted-foreground space-y-1">
                      <div><span className="font-semibold text-foreground">Score:</span> 94.5%</div>
                      <div><span className="font-semibold text-foreground">Location:</span> Lucknow, Uttar Pradesh, India</div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Timeline Item 3: Class 10 */}
                <motion.div variants={fadeInUp} className="relative">
                  {/* Bullet Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-foreground border-4 border-background" />
                  <Card className="border border-border bg-card shadow-sm hover:border-foreground transition-all">
                    <CardHeader className="p-5 pb-3 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <CardTitle className="text-lg font-bold">Matriculation (Class X)</CardTitle>
                        <CardDescription className="text-sm font-medium text-foreground/85 mt-1">
                          St. Joseph Inter College (ICSE Board)
                        </CardDescription>
                      </div>
                      <div className="text-left sm:text-right">
                        <Badge variant="outline" className="font-mono text-xs bg-secondary border border-border text-foreground">2020 Passed</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-5 pt-0 font-mono text-xs text-muted-foreground space-y-1">
                      <div><span className="font-semibold text-foreground">Score:</span> 95.5%</div>
                      <div><span className="font-semibold text-foreground">Location:</span> Lucknow, Uttar Pradesh, India</div>
                    </CardContent>
                  </Card>
                </motion.div>

              </div>

            </motion.div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-20 px-6 border-b border-border">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12"
            >
              {/* Section Header */}
              <div className="text-center md:text-left">
                <span className="font-mono text-xs tracking-widest text-foreground uppercase font-semibold">05 / Projects</span>
                <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2">Selected Works</h3>
              </div>

              {/* Projects Grid */}
              <div className="grid md:grid-cols-2 gap-8">
                
                {/* Project 1: Portfolio website */}
                <motion.div variants={fadeInUp}>
                  <Card className="h-full border border-border bg-card hover:shadow-md hover:border-foreground transition-all duration-300 flex flex-col">
                    <CardHeader className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <Code className="text-foreground" size={24} />
                        <div className="flex gap-2">
                          <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full border border-border" onClick={() => window.open("#", "_blank")} aria-label="GitHub Repository">
                            <Github size={14} />
                          </Button>
                          <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full border border-border" onClick={() => window.open("/", "_blank")} aria-label="Live Demo">
                            <ExternalLink size={14} />
                          </Button>
                        </div>
                      </div>
                      <CardTitle className="text-xl font-extrabold text-foreground">Professional Developer Portfolio</CardTitle>
                    </CardHeader>
                    <CardFooter className="p-6 pt-0 flex flex-wrap gap-1.5 border-t border-border mt-auto">
                      {["React", "Vite", "Tailwind CSS", "Framer Motion"].map((tech) => (
                        <Badge key={tech} variant="secondary" className="font-mono text-[10px] tracking-tight bg-secondary border border-border text-foreground">{tech}</Badge>
                      ))}
                    </CardFooter>
                  </Card>
                </motion.div>

                {/* Project 2: TO-DO list */}
                <motion.div variants={fadeInUp}>
                  <Card className="h-full border border-border bg-card hover:shadow-md hover:border-foreground transition-all duration-300 flex flex-col">
                    <CardHeader className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <Terminal className="text-foreground" size={24} />
                        <div className="flex gap-2">
                          <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full border border-border" onClick={() => window.open("#", "_blank")} aria-label="GitHub Repository">
                            <Github size={14} />
                          </Button>
                        </div>
                      </div>
                      <CardTitle className="text-xl font-extrabold text-foreground">Calculator & Task Tracker</CardTitle>
                    </CardHeader>
                    <CardFooter className="p-6 pt-0 flex flex-wrap gap-1.5 border-t border-border mt-auto">
                      {["Python", "Tkinter", "File I/O", "OOP"].map((tech) => (
                        <Badge key={tech} variant="secondary" className="font-mono text-[10px] tracking-tight bg-secondary border border-border text-foreground">{tech}</Badge>
                      ))}
                    </CardFooter>
                  </Card>
                </motion.div>

              </div>
            </motion.div>
          </div>
        </section>

        {/* ACHIEVEMENTS SECTION */}
        <section id="achievements" className="py-20 px-6 bg-background border-b border-border">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12"
            >
              {/* Section Header */}
              <div className="text-center md:text-left">
                <span className="font-mono text-xs tracking-widest text-foreground uppercase font-semibold">06 / Honors</span>
                <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2">Key Achievements</h3>
              </div>

              {/* Achievements Content */}
              <motion.div variants={fadeInUp} className="max-w-3xl mx-auto">
                <Card className="border border-border bg-card p-6 md:p-8 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-foreground" />
                  <CardContent className="space-y-6 p-0 pt-2">
                    {[
                      { icon: <Code className="text-foreground" />, title: "Solved 150+ DSA problems", desc: "Practiced standard questions covering Arrays, Trees, Sorting, Graphs, and Dynamic Programming on LeetCode." },
                      { icon: <Sparkles className="text-foreground" />, title: "Hackathon Participation", desc: "Collaborated in college-level programming contests and technical developer events, engineering functional prototypes in brief timelines." },
                      { icon: <Award className="text-foreground" />, title: "Academic Excellence", desc: "Maintained a strong focus throughout primary and secondary school, graduating with a 94.5% score in Class 12 (ISC) and a 95.5% score in Class 10 (ICSE)." }
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-4 items-start pb-4 border-b border-border last:border-0 last:pb-0">
                        <div className="p-3 bg-secondary rounded-lg border border-border">
                          {item.icon}
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-foreground">{item.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>

            </motion.div>
          </div>
        </section>

        {/* CODING PROFILES SECTION */}
        <section id="profiles" className="py-20 px-6 border-b border-border">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12"
            >
              {/* Section Header */}
              <div className="text-center md:text-left">
                <span className="font-mono text-xs tracking-widest text-foreground uppercase font-semibold">07 / Profiles</span>
                <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2">Coding Profiles</h3>
              </div>

              {/* Badges Container (Monochrome Style) */}
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                
                {/* LeetCode */}
                <motion.a 
                  variants={fadeInUp} 
                  href="https://leetcode.com/pravishmisra11a" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-6 bg-card border border-border hover:border-foreground hover:-translate-y-1 transition-all rounded-lg text-center"
                >
                  <div className="p-3 bg-secondary rounded-full mb-3 text-foreground">
                    <Code size={24} />
                  </div>
                  <span className="font-bold text-sm">LeetCode</span>
                  <span className="text-xs text-muted-foreground mt-1 font-mono">pravishmisra11a</span>
                </motion.a>

                {/* GitHub */}
                <motion.a 
                  variants={fadeInUp} 
                  href="https://github.com/pravishmisra311-lgtm" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-6 bg-card border border-border hover:border-foreground hover:-translate-y-1 transition-all rounded-lg text-center"
                >
                  <div className="p-3 bg-secondary rounded-full mb-3 text-foreground">
                    <Github size={24} />
                  </div>
                  <span className="font-bold text-sm">GitHub</span>
                  <span className="text-xs text-muted-foreground mt-1 font-mono">pravishmisra311-lgtm</span>
                </motion.a>

              </div>

            </motion.div>
          </div>
        </section>

        {/* RESUME DISPLAY SECTION */}
        <section id="resume" className="py-20 px-6 bg-background border-b border-border">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12"
            >
              {/* Section Header */}
              <div className="text-center md:text-left">
                <span className="font-mono text-xs tracking-widest text-foreground uppercase font-semibold">08 / Resume</span>
                <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2">Curriculum Vitae</h3>
              </div>

              {/* Resume Card Mockup */}
              <motion.div variants={fadeInUp} className="max-w-3xl mx-auto space-y-6">
                <Card className="border border-border bg-card shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-[4px] bg-foreground" />
                  
                  {/* Mock Paper Layout */}
                  <CardContent className="p-8 space-y-6">
                    {/* Header */}
                    <div className="text-center border-b border-border pb-4">
                      <h4 className="text-xl font-bold font-serif uppercase tracking-wider text-foreground">Pravish Misra</h4>
                      <p className="text-xs text-muted-foreground font-mono mt-1">
                        pravishmisra11a@gmail.com | 8127876930 | Lucknow, India
                      </p>
                    </div>

                    {/* Summary */}
                    <div className="space-y-1">
                      <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">Professional Summary</h5>
                      <p className="text-xs text-foreground/90 leading-relaxed">
                        Final-year Computer Science Engineering student passionate about Full Stack Development, Artificial Intelligence, and Software Engineering. Skilled in Java, Python, JavaScript, and modern web technologies. Actively seeking Software Development Engineer and Full Stack Development opportunities.
                      </p>
                    </div>

                    {/* Education */}
                    <div className="space-y-2">
                      <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">Education</h5>
                      <div className="text-xs flex justify-between text-foreground">
                        <div>
                          <span className="font-semibold text-foreground">BTech, Computer Science Engineering</span> — SRMCEM (AKTU)
                        </div>
                        <span className="font-mono text-muted-foreground">2023 - 2027</span>
                      </div>
                      <div className="text-xs flex justify-between text-foreground">
                        <div>
                          <span className="font-semibold text-foreground">Higher Secondary (Class XII, ISC)</span> — St. Joseph Inter College
                        </div>
                        <span className="font-mono text-muted-foreground">2021 Passed</span>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="space-y-1">
                      <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">Technical Skills</h5>
                      <p className="text-xs leading-relaxed text-foreground">
                        <span className="font-semibold">Languages:</span> Java, Python, JavaScript | <span className="font-semibold">Web:</span> React, HTML, CSS | <span className="font-semibold">Databases:</span> MySQL, PostgreSQL, MongoDB | <span className="font-semibold">Core:</span> DSA, DBMS, OS, OOP, Computer Networks
                      </p>
                    </div>
                  </CardContent>

                  <CardFooter className="p-6 bg-secondary border-t border-border flex flex-col sm:flex-row justify-between gap-4">
                    <p className="text-xs text-muted-foreground">Preview of verified CV format.</p>
                    <div className="flex gap-3 w-full sm:w-auto">
                      <Button
                        onClick={() => window.open("/resume.pdf", "_blank")}
                        className="bg-primary text-primary-foreground font-semibold px-4 py-2 text-xs rounded-md flex-1 sm:flex-none flex items-center gap-1.5 justify-center border border-primary"
                      >
                        <FileText size={14} /> View PDF
                      </Button>
                      <Button
                        onClick={() => {
                          const link = document.createElement('a');
                          link.href = '/resume.pdf';
                          link.download = 'Pravish_Misra_Resume.pdf';
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                          toast({ title: "Downloading Started", description: "Your resume download is in progress." });
                        }}
                        variant="outline"
                        className="border-border hover:bg-secondary font-semibold px-4 py-2 text-xs rounded-md flex-1 sm:flex-none flex items-center gap-1.5 justify-center text-foreground"
                      >
                        <Download size={14} /> Download PDF
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>

            </motion.div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-20 px-6 border-b border-border">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12"
            >
              {/* Section Header */}
              <div className="text-center md:text-left">
                <span className="font-mono text-xs tracking-widest text-foreground uppercase font-semibold">09 / Contact</span>
                <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2">Get in Touch</h3>
              </div>

              {/* Contact Grid */}
              <div className="grid md:grid-cols-[1fr_1.3fr] gap-12 items-start">
                
                {/* Details Column */}
                <motion.div variants={fadeInUp} className="space-y-6">
                  <h4 className="text-xl font-bold">Recruitment & Network Info</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    I am actively seeking SDE internships and full-time placements. Please feel free to call, email, or message me using the contact form!
                  </p>

                  <div className="space-y-4">
                    {/* Location */}
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-secondary rounded-lg border border-border text-foreground">
                        <MapPin size={18} />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase text-muted-foreground block">Address</span>
                        <span className="text-sm font-semibold">Lucknow, Uttar Pradesh, India</span>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-secondary rounded-lg border border-border text-foreground">
                        <Mail size={18} />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase text-muted-foreground block">Email</span>
                        <a href="mailto:pravishmisra11a@gmail.com" className="text-sm font-semibold hover:text-foreground/80 transition-colors">
                          pravishmisra11a@gmail.com
                        </a>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-secondary rounded-lg border border-border text-foreground">
                        <Phone size={18} />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase text-muted-foreground block">Phone</span>
                        <a href="tel:+918127876930" className="text-sm font-semibold hover:text-foreground/80 transition-colors">
                          +91 8127876930
                        </a>
                      </div>
                    </div>

                    {/* LinkedIn */}
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-secondary rounded-lg border border-border text-foreground">
                        <Linkedin size={18} />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase text-muted-foreground block">LinkedIn</span>
                        <a href="https://www.linkedin.com/in/pravish-misra-2b9a322a7?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold hover:text-foreground/80 transition-colors truncate block max-w-[250px]">
                          Pravish Misra Profile
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Form Column */}
                <motion.div variants={fadeInUp}>
                  <Card className="border border-border bg-card p-6 md:p-8">
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">Full Name</label>
                        <div className="relative">
                          <User size={16} className="absolute left-3 top-3.5 text-muted-foreground" />
                          <input
                            type="text"
                            id="name"
                            placeholder="Your Name"
                            value={formName}
                            onChange={(e) => setFormName(e.target.value)}
                            className="w-full bg-background border border-border focus:border-foreground focus:ring-1 focus:ring-foreground rounded-md py-3 pl-10 pr-4 text-sm outline-none transition-colors text-foreground"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label htmlFor="email" className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">Email Address</label>
                        <div className="relative">
                          <Mail size={16} className="absolute left-3 top-3.5 text-muted-foreground" />
                          <input
                            type="email"
                            id="email"
                            placeholder="your.email@example.com"
                            value={formEmail}
                            onChange={(e) => setFormEmail(e.target.value)}
                            className="w-full bg-background border border-border focus:border-foreground focus:ring-1 focus:ring-foreground rounded-md py-3 pl-10 pr-4 text-sm outline-none transition-colors text-foreground"
                          />
                        </div>
                      </div>

                      {/* Message */}
                      <div className="space-y-1.5">
                        <label htmlFor="message" className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">Message</label>
                        <textarea
                          id="message"
                          rows={4}
                          placeholder="Your Message..."
                          value={formMessage}
                          onChange={(e) => setFormMessage(e.target.value)}
                          className="w-full bg-background border border-border focus:border-foreground focus:ring-1 focus:ring-foreground rounded-md py-3 px-4 text-sm outline-none transition-colors resize-none text-foreground"
                        />
                      </div>

                      {/* Submit */}
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-md flex items-center justify-center gap-2 border border-primary"
                      >
                        {isSubmitting ? (
                          <>Sending Message...</>
                        ) : (
                          <>
                            Send Message <Send size={14} />
                          </>
                        )}
                      </Button>
                    </form>
                  </Card>
                </motion.div>

              </div>
            </motion.div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="py-8 border-t border-border bg-card">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="font-serif font-extrabold text-lg tracking-wide text-foreground">Pravish Misra</span>
            <span className="text-xs text-muted-foreground font-mono">© 2026 PRAVISH MISRA. All rights reserved.</span>
          </div>
          
          <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
            <a href="mailto:pravishmisra11a@gmail.com" className="hover:text-foreground transition-colors">Email</a>
            <a href="https://www.linkedin.com/in/pravish-misra-2b9a322a7?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">LinkedIn</a>
            <a href="https://github.com/pravishmisra311-lgtm" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">GitHub</a>
            <a href="https://leetcode.com/pravishmisra11a" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">LeetCode</a>
          </div>
        </div>
      </footer>

      {/* Back to Top FAB */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 p-3 bg-primary text-primary-foreground hover:opacity-90 rounded-full shadow-lg z-50 border border-border flex items-center justify-center transition-all duration-300"
            aria-label="Back to Top"
          >
            <ChevronUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
