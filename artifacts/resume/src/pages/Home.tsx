import { useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Code, Cpu, Database, Mail, Github, Linkedin, ChevronDown, BookOpen, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

function SectionHeading({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase mb-2">{number}</p>
      <h3
        className="text-3xl md:text-4xl font-bold inline-block border-b-2 border-foreground pb-1"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        {children}
      </h3>
    </div>
  );
}

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="font-serif font-bold text-lg tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            PM
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            {["About", "Skills", "Education", "Projects", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-muted-foreground hover:text-foreground transition-colors tracking-wide"
                data-testid={`nav-link-${item.toLowerCase()}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="pt-14">
        {/* Hero Section */}
        <section id="hero" className="min-h-[calc(100vh-3.5rem)] flex items-center px-6 py-20 border-b border-border">
          <div className="max-w-5xl mx-auto w-full">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="space-y-6"
            >
              <motion.p variants={fadeIn} className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                BTech Computer Science Student
              </motion.p>

              <motion.h1
                variants={fadeIn}
                className="text-6xl md:text-8xl font-bold tracking-tight leading-none"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Prvaish<br />Misra
              </motion.h1>

              <motion.p variants={fadeIn} className="max-w-xl text-base text-muted-foreground leading-relaxed mt-4">
                Building the foundation for a career in tech. Driven to solve problems, write clean code, and turn ideas into real-world applications.
              </motion.p>

              <motion.div variants={fadeIn} className="flex flex-wrap gap-3 pt-6">
                <Button
                  onClick={() => scrollTo("projects")}
                  className="bg-foreground text-background hover:bg-foreground/85 font-medium px-8 py-5 rounded-none text-sm tracking-wide"
                  data-testid="button-view-projects"
                >
                  View My Work <ChevronDown size={16} className="ml-2" />
                </Button>
                <Button
                  onClick={() => scrollTo("contact")}
                  variant="outline"
                  className="border-foreground text-foreground hover:bg-secondary font-medium px-8 py-5 rounded-none text-sm tracking-wide"
                  data-testid="button-get-in-touch"
                >
                  Get in Touch
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 border-b border-border">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn}>
                <SectionHeading number="01">About Me</SectionHeading>
              </motion.div>
              <div className="grid md:grid-cols-2 gap-16 items-start">
                <motion.div variants={fadeIn} className="space-y-5 text-base text-muted-foreground leading-relaxed">
                  <p>
                    I am a passionate Computer Science student diving deep into the world of software development. What started as curiosity has grown into a drive to build real-world solutions that matter.
                  </p>
                  <p>
                    Currently pursuing my BTech in CS, I spend my time exploring algorithms, mastering new languages, and understanding how technology can be leveraged to create impact. I believe in writing code that is not only functional but clean and maintainable.
                  </p>
                  <p>
                    When I am not coding, I explore the latest tech trends, participate in hackathons, and continuously expand my knowledge base.
                  </p>
                </motion.div>
                <motion.div variants={fadeIn} className="bg-card border border-border aspect-square flex items-center justify-center">
                  <Code size={56} className="text-border" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-6 bg-card border-b border-border">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn}>
                <SectionHeading number="02">Technical Skills</SectionHeading>
              </motion.div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "Java", icon: <Terminal size={22} /> },
                  { name: "Python", icon: <Cpu size={22} /> },
                  { name: "HTML", icon: <BookOpen size={22} /> },
                  { name: "CSS", icon: <Layers size={22} /> },
                ].map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={fadeIn}
                    className="flex flex-col items-center justify-center gap-3 p-8 bg-background border border-border hover:border-foreground transition-colors duration-200 cursor-default"
                    data-testid={`skill-card-${skill.name.toLowerCase()}`}
                  >
                    <div className="text-muted-foreground">{skill.icon}</div>
                    <span className="font-mono text-sm font-medium tracking-wide">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-24 px-6 border-b border-border">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn}>
                <SectionHeading number="03">Education</SectionHeading>
              </motion.div>

              <div className="space-y-0 divide-y divide-border border border-border">
                {[
                  {
                    title: "BTech Computer Science",
                    status: "In Progress",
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
                  <motion.div
                    key={i}
                    variants={fadeIn}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 hover:bg-card transition-colors"
                    data-testid={`education-item-${i}`}
                  >
                    <div className="flex-1">
                      <h4
                        className="text-lg font-bold mb-1"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        {edu.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{edu.desc}</p>
                    </div>
                    <span className="font-mono text-xs tracking-widest uppercase border border-foreground px-3 py-1 whitespace-nowrap self-start sm:self-center">
                      {edu.status}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6 bg-card border-b border-border">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn}>
                <SectionHeading number="04">Selected Projects</SectionHeading>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-border border border-border">
                {[
                  {
                    title: "Student Grade Tracker",
                    desc: "A console-based application to manage and calculate student grades with input validation and statistical reporting.",
                    tech: ["Java", "OOP", "Scanner"],
                    icon: <Database size={20} />
                  },
                  {
                    title: "Personal Portfolio",
                    desc: "A responsive portfolio website built from scratch, showcasing personal projects with clean design and semantic markup.",
                    tech: ["HTML5", "CSS3", "Flexbox"],
                    icon: <Code size={20} />
                  },
                  {
                    title: "TaskMaster App",
                    desc: "A dual-purpose desktop utility combining a calculator with a to-do list manager, demonstrating state management concepts.",
                    tech: ["Python", "Tkinter", "File I/O"],
                    icon: <Terminal size={20} />
                  }
                ].map((project, i) => (
                  <motion.div
                    key={i}
                    variants={fadeIn}
                    className="p-8 bg-background flex flex-col gap-4 hover:bg-card transition-colors"
                    data-testid={`project-card-${i}`}
                  >
                    <div className="text-muted-foreground">{project.icon}</div>
                    <h4
                      className="text-xl font-bold"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {project.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-grow">{project.desc}</p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tech.map((t) => (
                        <span key={t} className="text-xs font-mono border border-border px-2 py-0.5 text-muted-foreground">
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
        <section id="contact" className="py-32 px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div variants={fadeIn}>
                <SectionHeading number="05">Get In Touch</SectionHeading>
              </motion.div>
              <motion.p variants={fadeIn} className="text-base text-muted-foreground max-w-lg leading-relaxed">
                I am currently looking for new opportunities, internships, and exciting projects. Whether you have a question or just want to say hi, I will do my best to get back to you.
              </motion.p>
              <motion.div variants={fadeIn} className="flex gap-4 pt-2">
                <a
                  href="#contact"
                  className="p-4 border border-border hover:border-foreground hover:bg-card transition-all duration-200"
                  aria-label="Email"
                  data-testid="contact-email"
                >
                  <Mail size={20} />
                </a>
                <a
                  href="#contact"
                  className="p-4 border border-border hover:border-foreground hover:bg-card transition-all duration-200"
                  aria-label="GitHub"
                  data-testid="contact-github"
                >
                  <Github size={20} />
                </a>
                <a
                  href="#contact"
                  className="p-4 border border-border hover:border-foreground hover:bg-card transition-all duration-200"
                  aria-label="LinkedIn"
                  data-testid="contact-linkedin"
                >
                  <Linkedin size={20} />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="py-6 border-t border-border">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
          <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase">Prvaish Misra</span>
          <span className="font-mono text-xs text-muted-foreground">2026</span>
        </div>
      </footer>
    </div>
  );
}
