import { useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Code, Cpu, Database, Mail, Github, Linkedin, ChevronDown, BookOpen, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  // Ensure the page always scrolls to top on load, and fix smooth scrolling
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      {/* Background ambient effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[128px]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-mono font-bold text-xl tracking-tighter">
            <span className="text-primary">P</span>M<span className="text-primary">_</span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            {['About', 'Skills', 'Education', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid={`nav-link-${item.toLowerCase()}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-16">
        {/* Hero Section */}
        <section id="hero" className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-6 py-20">
          <div className="max-w-4xl mx-auto w-full">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="space-y-6"
            >
              <motion.div variants={fadeIn} className="flex items-center space-x-2 text-primary font-mono text-sm mb-4">
                <Terminal size={16} />
                <span>Hello, World! I am</span>
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-extrabold tracking-tight">
                Prvaish Misra
              </motion.h1>
              
              <motion.h2 variants={fadeIn} className="text-2xl md:text-4xl text-muted-foreground font-light">
                BTech Computer Science Student <span className="text-primary opacity-50">|</span> Aspiring Developer
              </motion.h2>
              
              <motion.p variants={fadeIn} className="max-w-2xl text-lg text-muted-foreground/80 leading-relaxed mt-6">
                Building the foundation for a career in tech. Driven to solve problems, write clean code, and turn ideas into real-world applications.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-wrap gap-4 pt-8">
                <Button 
                  onClick={() => scrollTo('projects')}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-8 py-6 rounded-none relative group overflow-hidden"
                  data-testid="button-view-projects"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    View My Work <ChevronDown size={18} />
                  </span>
                </Button>
                <Button 
                  onClick={() => scrollTo('contact')}
                  variant="outline" 
                  className="border-border hover:bg-secondary/50 font-medium px-8 py-6 rounded-none"
                  data-testid="button-get-in-touch"
                >
                  Get in Touch
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 bg-card/30 border-y border-border/50">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.h3 variants={fadeIn} className="text-3xl font-bold mb-8 flex items-center gap-3">
                <span className="text-primary font-mono text-xl">01.</span> About Me
              </motion.h3>
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div variants={fadeIn} className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    I am a passionate Computer Science student diving deep into the world of software development. What started as curiosity has grown into a drive to build real-world solutions that matter.
                  </p>
                  <p>
                    Currently pursuing my BTech in CS, I spend my time exploring algorithms, mastering new languages, and understanding how technology can be leveraged to create impact. I believe in writing code that is not only functional but clean and maintainable.
                  </p>
                  <p>
                    When I am not coding, I'm usually exploring the latest tech trends, participating in hackathons, or continuously expanding my knowledge base.
                  </p>
                </motion.div>
                <motion.div variants={fadeIn} className="relative group">
                  <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4 -z-10 transition-transform group-hover:translate-x-6 group-hover:translate-y-6 duration-300"></div>
                  <div className="aspect-square bg-secondary border border-border flex items-center justify-center overflow-hidden">
                    <Code size={64} className="text-primary/50" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.h3 variants={fadeIn} className="text-3xl font-bold mb-12 flex items-center gap-3">
                <span className="text-primary font-mono text-xl">02.</span> Technical Arsenal
              </motion.h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: 'Java', icon: <Terminal size={24} />, color: 'hover:border-orange-500/50 hover:bg-orange-500/5' },
                  { name: 'Python', icon: <Cpu size={24} />, color: 'hover:border-blue-500/50 hover:bg-blue-500/5' },
                  { name: 'HTML', icon: <BookOpen size={24} />, color: 'hover:border-red-500/50 hover:bg-red-500/5' },
                  { name: 'CSS', icon: <Layers size={24} />, color: 'hover:border-blue-400/50 hover:bg-blue-400/5' },
                ].map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    variants={fadeIn}
                    className={`flex flex-col items-center justify-center p-8 bg-card border border-border/50 rounded-lg transition-all duration-300 ${skill.color} group cursor-default`}
                    data-testid={`skill-card-${skill.name.toLowerCase()}`}
                  >
                    <div className="text-muted-foreground group-hover:text-primary transition-colors mb-4">
                      {skill.icon}
                    </div>
                    <span className="font-mono font-medium tracking-wide">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-24 px-6 bg-card/30 border-y border-border/50">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.h3 variants={fadeIn} className="text-3xl font-bold mb-12 flex items-center gap-3">
                <span className="text-primary font-mono text-xl">03.</span> Education
              </motion.h3>
              
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                {[
                  {
                    title: "BTech Computer Science",
                    status: "Currently Pursuing (In Progress)",
                    desc: "Building core foundations in algorithms, data structures, and software engineering principles."
                  },
                  {
                    title: "12th Grade",
                    status: "Passed",
                    desc: "Focused on Science and Mathematics, developing strong analytical and problem-solving skills."
                  },
                  {
                    title: "10th Grade",
                    status: "Passed",
                    desc: "Completed primary education with distinction."
                  }
                ].map((edu, i) => (
                  <motion.div key={i} variants={fadeIn} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-secondary text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      <BookOpen size={16} />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded border border-border/50 bg-card hover:border-primary/50 transition-colors">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-2">
                        <h4 className="font-bold text-lg text-foreground">{edu.title}</h4>
                        <span className="text-primary font-mono text-sm bg-primary/10 px-3 py-1 mt-2 sm:mt-0">{edu.status}</span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{edu.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.h3 variants={fadeIn} className="text-3xl font-bold mb-12 flex items-center gap-3">
                <span className="text-primary font-mono text-xl">04.</span> Selected Projects
              </motion.h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Student Grade Tracker",
                    desc: "A robust console-based application built to help educators efficiently manage and calculate student grades. Features input validation and statistical reporting.",
                    tech: ["Java", "OOP", "Scanner"],
                    icon: <Database className="text-primary mb-6" size={32} />
                  },
                  {
                    title: "Personal Portfolio",
                    desc: "A responsive, modern portfolio website showcasing personal projects and skills. Built from scratch with a focus on clean design and semantic markup.",
                    tech: ["HTML5", "CSS3", "Flexbox"],
                    icon: <Code className="text-primary mb-6" size={32} />
                  },
                  {
                    title: "TaskMaster Calculator",
                    desc: "A dual-purpose desktop utility application combining a standard calculator with a to-do list manager, demonstrating state management and UI concepts.",
                    tech: ["Python", "Tkinter", "File I/O"],
                    icon: <Terminal className="text-primary mb-6" size={32} />
                  }
                ].map((project, i) => (
                  <motion.div 
                    key={i} 
                    variants={fadeIn}
                    className="p-8 border border-border/50 bg-card hover:border-primary/50 transition-all duration-300 flex flex-col h-full group"
                    data-testid={`project-card-${i}`}
                  >
                    {project.icon}
                    <h4 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h4>
                    <p className="text-muted-foreground text-sm mb-6 flex-grow leading-relaxed">{project.desc}</p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tech.map(t => (
                        <span key={t} className="text-xs font-mono text-primary bg-primary/10 px-2 py-1">
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 bg-card/30 border-t border-border/50">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div variants={fadeIn} className="text-primary font-mono text-sm mb-4">
                05. What's Next?
              </motion.div>
              <motion.h3 variants={fadeIn} className="text-4xl md:text-5xl font-bold">
                Get In Touch
              </motion.h3>
              <motion.p variants={fadeIn} className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto leading-relaxed">
                I'm currently looking for new opportunities, internships, and exciting projects. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex justify-center gap-6 pt-4">
                <a href="#contact" className="p-4 border border-border/50 bg-secondary hover:border-primary hover:text-primary transition-all duration-300 rounded-full" aria-label="Email" data-testid="contact-email">
                  <Mail size={24} />
                </a>
                <a href="#contact" className="p-4 border border-border/50 bg-secondary hover:border-primary hover:text-primary transition-all duration-300 rounded-full" aria-label="GitHub" data-testid="contact-github">
                  <Github size={24} />
                </a>
                <a href="#contact" className="p-4 border border-border/50 bg-secondary hover:border-primary hover:text-primary transition-all duration-300 rounded-full" aria-label="LinkedIn" data-testid="contact-linkedin">
                  <Linkedin size={24} />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center border-t border-border/50 text-sm font-mono text-muted-foreground">
        <p>Built with determination by Prvaish Misra</p>
      </footer>
    </div>
  );
}
