import {
  ArrowUpRight,
  Mail,
  Github,
  Linkedin,
  MapPin,
  ExternalLink,
  Cpu,
  Eye,
  Brain,
  Code2,
  HardDrive,
  Trophy,
  GraduationCap,
  FileText
} from 'lucide-react';

import { ThemeSwitcher } from './components/ThemeSwitcher';
import { CommandBar } from './components/CommandBar';
import { ProfileImagePlaceholder } from './components/ProfileImagePlaceholder';

// Types
interface Project {
  id: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  keyWork: string[];
  tech: string[];
  achievement?: string;
  year: string;
  link?: string;
}

interface Achievement {
  id: string;
  title: string;
  organization: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}

interface Social {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}

// Data
const personalInfo = {
  name: "Syed Haseebur Rahaman",
  title: "AI & ML Engineer",
  phone: "+91-7019787430",
  email: "haseebrahaman61@gmail.com",
  location: "Bengaluru, India",
  education: [
    {
      degree: "B.Tech in AI & Machine Learning",
      institution: "PES University",
      year: "2023–2027",
      score: "CGPA: 8.09"
    },
    {
      degree: "Class XII",
      institution: "Sri Chaitanya Techno School",
      year: "2021–2023",
      score: "89%"
    },
    {
      degree: "Class X",
      institution: "International Indian School Dammam",
      year: "2019–2021",
      score: "91%"
    }
  ],
  summary: "Building real-world intelligent systems across Generative AI, Edge AI, IoT, and full-stack web platforms. Focused on combining machine learning, embedded systems, and scalable software to solve real problems in healthcare, surveillance, mobility, and financial analytics."
};

const socials: Social[] = [
  { name: "GitHub", href: "https://github.com", icon: Github },
  { name: "LinkedIn", href: "https://linkedin.com/in/syed-haseebur-rahaman", icon: Linkedin },
  { name: "Resume", href: "/resume.pdf", icon: FileText },
];

const skills = {
  programming: ["Python", "C", "C++", "Embedded C (ESP32)"],
  aiMl: ["Supervised Learning", "Concept Drift", "Model Deployment"],
  computerVision: ["OpenPose", "YOLO", "Stable Diffusion", "SDXL"],
  webBackend: ["React", "Three.js", "Flask", "REST APIs"],
  systemsHardware: ["IoT", "Edge AI", "Sensor Fusion", "Real-Time Data Processing"]
};

const projects: Project[] = [
  {
    id: '1',
    title: 'GenVision',
    description: 'Pose-Conditioned Generative Animation',
    problem: 'Creating consistent animated characters from real human motion is complex and computationally intensive.',
    solution: 'Built a system that extracts pose maps from video frames and generates animated characters using diffusion models.',
    keyWork: [
      'Pose extraction from videos',
      'Character generation using Stable Diffusion v1.5 and SDXL',
      'Temporal and style consistency via IP-Adapter',
      'GPU acceleration for performance',
      'Radar & camera skeleton visualization'
    ],
    tech: ['Python', 'OpenCV', 'Stable Diffusion', 'SDXL', 'OpenPose', 'YOLO', 'ESP32-S3'],
    year: '2024'
  },
  {
    id: '2',
    title: 'SENTINEL',
    description: 'AI Border Surveillance Prototype',
    problem: 'Traditional radar systems struggle with intelligent tracking and obstacle prediction.',
    solution: 'Designed an AI-driven edge surveillance architecture with human trajectory prediction and real-time detection.',
    keyWork: [
      'Human trajectory prediction using mmWave radar',
      'Micro-Doppler signal analysis for real-time detection',
      'Edge AI processing',
      'Long-range LoRa deployment (5–10 km)'
    ],
    tech: ['mmWave Radar', 'Edge AI', 'Signal Processing', 'LoRa', 'Embedded Systems'],
    year: '2024'
  },
  {
    id: '3',
    title: 'PHMDS',
    description: 'Patient Health Monitoring & Diagnosis System',
    problem: 'Lack of scalable telemedicine platforms integrating real-time vitals and AI imaging.',
    solution: 'Built a unified healthcare platform with IoT monitoring and AI-powered dashboards.',
    keyWork: [
      'Real-time health tracking',
      'Automated alerts',
      'Doctor–patient dashboards',
      'Scalable telemedicine architecture'
    ],
    tech: ['IoT', 'Healthcare AI', 'Real-time Analytics', 'Web Dashboard'],
    achievement: 'HackVerse 2025',
    year: '2025'
  },
  {
    id: '4',
    title: 'Rider Telemetry System',
    description: 'Motion Analytics Wearable',
    achievement: 'Top 10 – Ather Energy Hackathon',
    problem: 'Need for real-time rider and vehicle motion insights.',
    solution: 'Built a wearable telemetry system with lean angle estimation and ride phase detection.',
    keyWork: [
      'Lean angle estimation using IMU + GNSS',
      'Ride phase detection',
      'Real-time 3D bike orientation visualization',
      'Robustness against noise, latency, shocks'
    ],
    tech: ['ESP32', 'BNO055 IMU', 'GNSS', 'Embedded C/C++', 'Three.js', 'Firebase'],
    year: '2024'
  },
  {
    id: '5',
    title: 'CryptoX',
    description: 'Live Cryptocurrency Analytics Platform',
    problem: 'Need for real-time crypto analytics and ML signals in one dashboard.',
    solution: 'Built and deployed a full-stack analytics platform with live market data and ML predictions.',
    keyWork: [
      'Live market dashboards and alerts',
      'Historical + live price API integration',
      'ML price & sentiment signals via Flask API',
      'Authentication and responsive UI'
    ],
    tech: ['React', 'TypeScript', 'Tailwind', 'Python', 'Flask', 'scikit-learn', 'Clerk', 'Vercel'],
    year: '2024'
  }
];

const achievements: Achievement[] = [
  { id: '1', title: 'Top 10 Finalist', organization: 'Ignition 1.0, Ather Energy Hackathon', icon: Trophy },
  { id: '2', title: 'Top 60 out of 400+ teams', organization: 'HackVerse 2025, MIT Bengaluru', icon: Trophy },
  { id: '3', title: 'Prof. C. N. R. Rao Merit Scholarship', organization: 'Top 20%', icon: GraduationCap },
  { id: '4', title: 'Distinction Scholarship', organization: 'CGPA ≥ 7.75', icon: GraduationCap },
];

// Section Header Component
function SectionHeader({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-6 mb-12">
      <span className="text-sm tracking-widest uppercase whitespace-nowrap" style={{ color: 'var(--text)', opacity: 0.5 }}>
        {label}
      </span>
      <div className="flex-1 h-px" style={{ backgroundColor: 'var(--border)', opacity: 0.3 }} />
    </div>
  );
}

// Skill Category Component
function SkillCategory({ icon: Icon, title, skills }: { icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>; title: string; skills: string[] }) {
  return (
    <div
      className="group p-8 rounded-2xl border transition-all duration-300 hover:scale-[1.02]"
      style={{
        backgroundColor: 'var(--card)',
        borderColor: 'var(--border)',
        boxShadow: '0 4px 24px -4px rgba(0,0,0,0.1)'
      }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
          style={{ backgroundColor: 'var(--bg)', opacity: 0.8 }}
        >
          <Icon className="w-5 h-5" style={{ color: 'var(--text)', opacity: 0.7 }} />
        </div>
        <h3 className="text-base font-medium" style={{ color: 'var(--text)' }}>{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="text-xs px-3 py-1.5 rounded-lg border transition-colors hover:opacity-100"
            style={{
              backgroundColor: 'var(--bg)',
              color: 'var(--text)',
              opacity: 0.6,
              borderColor: 'var(--border)'
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

// Project Card Component
function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className="group p-8 md:p-10 rounded-2xl border transition-all duration-300 hover:scale-[1.01]"
      style={{
        backgroundColor: 'var(--card)',
        borderColor: 'var(--border)',
        boxShadow: '0 4px 24px -4px rgba(0,0,0,0.1)',
        marginTop: '3rem'
      }}
    >
      <div className="flex items-start justify-between gap-6 mb-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h3 className="text-xl font-semibold" style={{ color: 'var(--text)' }}>
              {project.title}
            </h3>
            {project.achievement && (
              <span
                className="text-[10px] px-2.5 py-1 rounded-full font-medium"
                style={{
                  backgroundColor: 'rgba(245,158,11,0.15)',
                  color: '#fbbf24',
                  border: '1px solid rgba(245,158,11,0.2)'
                }}
              >
                {project.achievement}
              </span>
            )}
          </div>
          <p className="text-sm" style={{ color: 'var(--text)', opacity: 0.6 }}>{project.description}</p>
        </div>
        <span
          className="text-sm font-mono shrink-0"
          style={{ color: 'var(--text)', opacity: 0.4 }}
        >
          {project.year}
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <p
            className="text-[11px] uppercase tracking-wider mb-2"
            style={{ color: 'var(--text)', opacity: 0.4 }}
          >
            Problem
          </p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text)', opacity: 0.75 }}>
            {project.problem}
          </p>
        </div>
        <div>
          <p
            className="text-[11px] uppercase tracking-wider mb-2"
            style={{ color: 'var(--text)', opacity: 0.4 }}
          >
            Solution
          </p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text)', opacity: 0.75 }}>
            {project.solution}
          </p>
        </div>
      </div>

      <div className="mb-6">
        <p
          className="text-[11px] uppercase tracking-wider mb-3"
          style={{ color: 'var(--text)', opacity: 0.4 }}
        >
          Key Work
        </p>
        <ul className="grid md:grid-cols-2 gap-2">
          {project.keyWork.slice(0, 4).map((work, i) => (
            <li
              key={i}
              className="text-sm flex items-start gap-2.5"
              style={{ color: 'var(--text)', opacity: 0.7 }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                style={{ backgroundColor: 'var(--text)', opacity: 0.3 }}
              />
              {work}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="text-xs px-3 py-1.5 rounded-lg border"
            style={{
              backgroundColor: 'var(--bg)',
              color: 'var(--text)',
              opacity: 0.55,
              borderColor: 'var(--border)'
            }}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

// Achievement Card Component
function AchievementCard({ achievement }: { achievement: Achievement }) {
  const Icon = achievement.icon;
  return (
    <div
      className="flex items-start gap-4 p-6 rounded-2xl border transition-all duration-300 hover:scale-[1.02]"
      style={{
        backgroundColor: 'var(--card)',
        borderColor: 'var(--border)',
        boxShadow: '0 4px 24px -4px rgba(0,0,0,0.1)'
      }}
    >
      <div
        className="w-12 h-12 rounded-xl border flex items-center justify-center shrink-0"
        style={{
          backgroundColor: 'var(--bg)',
          borderColor: 'var(--border)',
          opacity: 0.8
        }}
      >
        <Icon className="w-5 h-5" style={{ color: '#fbbf24' }} />
      </div>
      <div className="flex-1">
        <h3 className="text-base font-medium mb-1" style={{ color: 'var(--text)' }}>
          {achievement.title}
        </h3>
        <p className="text-sm" style={{ color: 'var(--text)', opacity: 0.6 }}>
          {achievement.organization}
        </p>
      </div>
    </div>
  );
}

// Education Card Component
function EducationCard({ education }: { education: { degree: string; institution: string; year: string; score: string } }) {
  return (
    <div
      className="p-8 md:p-10 rounded-2xl border transition-all duration-300 hover:scale-[1.01]"
      style={{
        backgroundColor: 'var(--card)',
        borderColor: 'var(--border)',
        boxShadow: '0 4px 24px -4px rgba(0,0,0,0.1)'
      }}
    >
      <div className="flex items-start justify-between gap-6 flex-col md:flex-row">
        <div className="flex-1">
          <h3 className="text-lg font-medium mb-1" style={{ color: 'var(--text)' }}>
            {education.degree}
          </h3>
          <p className="text-sm" style={{ color: 'var(--text)', opacity: 0.6 }}>
            {education.institution}
          </p>
        </div>
        <div className="text-left md:text-right shrink-0">
          <p
            className="text-sm font-mono"
            style={{ color: 'var(--text)', opacity: 0.7 }}
          >
            {education.year}
          </p>
          <p
            className="text-sm"
            style={{ color: 'var(--text)', opacity: 0.4 }}
          >
            {education.score}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div
      className="min-h-screen font-sans antialiased selection:bg-yellow-500/20 pb-40"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      {/* Background */}
      <div
        className="fixed inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.08),rgba(0,0,0,0))] pointer-events-none"
      />

      {/* Main Container */}
      <div className="relative max-w-6xl mx-auto px-6 md:px-10 lg:px-16 pb-32">

        {/* Hero Section - Header with Top-Right Avatar */}
        <section
          id="home"
          className="py-16 md:py-24 min-h-[60vh] flex flex-col gap-10"
        >
          {/* Top row: Name / subtitle / actions on left, avatar on right */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
            <div className="flex-1 space-y-6 max-w-3xl">
              {/* Availability Badge */}
              <div className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                <span
                  className="text-sm"
                  style={{ color: 'var(--text)', opacity: 0.6 }}
                >
                  Available for internships & collaborations
                </span>
              </div>

              {/* Name & subtitle */}
              <div className="space-y-3">
                <h1
                  className="text-5xl md:text-6xl font-semibold tracking-tight"
                  style={{ color: 'var(--text)' }}
                >
                  {personalInfo.name}
                </h1>
                <p
                  className="text-xl"
                  style={{ color: 'var(--text)', opacity: 0.75 }}
                >
                  AI/ML engineer building real-world intelligent systems across Generative AI, Edge AI, IoT & full-stack products.
                </p>
              </div>

              {/* Contact row + socials */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-[1.02]"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--bg)' }}
                >
                  <Mail className="w-4 h-4" />
                  Email
                </a>
                <div
                  className="flex items-center gap-2 text-sm"
                  style={{ color: 'var(--text)', opacity: 0.6 }}
                >
                  <MapPin className="w-4 h-4" />
                  {personalInfo.location}
                </div>
                <div className="flex items-center gap-2">
                  {socials.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-xl border text-xs transition-colors hover:bg-zinc-100/20"
                        style={{
                          borderColor: 'var(--border)',
                          color: 'var(--text)',
                          opacity: 0.75,
                          backgroundColor: 'var(--card)'
                        }}
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Avatar on the right */}
            <div className="shrink-0 flex justify-center lg:justify-end">
              <ProfileImagePlaceholder />
            </div>
          </div>

          {/* About paragraph beneath header */}
          <div className="max-w-3xl text-base md:text-lg leading-relaxed" style={{ color: 'var(--text)', opacity: 0.7 }}>
            {personalInfo.summary}
          </div>
        </section>

        {/* Education Section */}
        <section className="py-12 md:py-16 scroll-mt-8" id="education">
          <SectionHeader label="Education" />
          <div className="space-y-6">
            {personalInfo.education.map((edu, index) => (
              <EducationCard key={index} education={edu} />
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-12 md:py-16 scroll-mt-8" id="skills">
          <SectionHeader label="Skills" />
          <div className="grid md:grid-cols-2 gap-6">
            <SkillCategory icon={Code2} title="Programming" skills={skills.programming} />
            <SkillCategory icon={Brain} title="AI / Machine Learning" skills={skills.aiMl} />
            <SkillCategory icon={Eye} title="Computer Vision & Gen AI" skills={skills.computerVision} />
            <SkillCategory icon={Cpu} title="Web & Backend" skills={skills.webBackend} />
            <SkillCategory icon={HardDrive} title="Systems & Hardware" skills={skills.systemsHardware} />
          </div>
        </section>

        {/* Projects Section */}
        <section className="py-12 md:py-16 scroll-mt-8" id="projects">
          <SectionHeader label="Projects" />
          <div className="space-y-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* Achievements Section */}
        <section className="py-12 md:py-16 scroll-mt-8" id="achievements">
          <SectionHeader label="Achievements" />
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement) => (
              <AchievementCard key={achievement.id} achievement={achievement} />
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-12 md:py-16 scroll-mt-8" id="contact">
          <SectionHeader label="Let's Connect" />
          <p
            className="text-base leading-relaxed mb-8 max-w-2xl"
            style={{ color: 'var(--text)', opacity: 0.7 }}
          >
            I'm actively looking for internships, research opportunities, and collaborations in AI/ML.
            Whether you have a project in mind or just want to chat about AI systems, feel free to reach out.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group hover:scale-105"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--bg)' }}
            >
              <Mail className="w-4 h-4" />
              Get in touch
              <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>

            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border rounded-xl text-sm transition-all duration-200 group hover:scale-105"
                  style={{
                    borderColor: 'var(--border)',
                    color: 'var(--text)',
                    opacity: 0.8,
                    backgroundColor: 'var(--card)'
                  }}
                >
                  <Icon className="w-4 h-4" />
                  {social.name}
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <footer
          className="py-16 mt-16"
          style={{
            borderColor: 'var(--border)',
            borderTopWidth: 1,
            borderStyle: 'solid',
            opacity: 0.3
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
            <p style={{ color: 'var(--text)' }}>
              © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
            </p>
            <p className="font-mono" style={{ color: 'var(--text)' }}>
              Built with intention
            </p>
          </div>
        </footer>
      </div>

      {/* Floating Components */}
      <ThemeSwitcher />
      <CommandBar />
    </div>
  );
}
