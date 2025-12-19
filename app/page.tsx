"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail, Linkedin, Phone } from "lucide-react";
import { Badge } from "../components/Badge";
import { Card } from "../components/Card";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Section } from "../components/Section";
import { Typewriter } from "../components/Typewriter";
import {
  contact,
  education,
  experiences,
  hero,
  projects,
  skills,
  certifications,
  involvement,
} from "../data/content";

export default function Page() {
  return (
    <div id="top" className="bg-background text-foreground">
      <Header />
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-16">
        <Hero />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Certifications />
        <Involvement />
        <Contact />
      </div>
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <div className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-center">
      <div className="space-y-6">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-sm uppercase tracking-[0.2em] text-accent-200"
        >
          Data engineer · {hero.location}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
          className="text-5xl font-semibold leading-tight sm:text-6xl"
        >
          {hero.name}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
          className="text-base font-semibold text-orange-300 sm:text-lg"
        >
          <Typewriter
            text="Building real-time data pipelines | Optimizing ETL/ELT workflows"
            className="text-orange-300"
          />
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="max-w-2xl text-lg text-foreground/80"
        >
          {hero.summary}
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="flex flex-wrap gap-3"
        >
          <a
            href={hero.ctaPrimary.href}
            className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-3 text-sm font-semibold text-background shadow-glow transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-200 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {hero.ctaPrimary.label}
            <ArrowDown size={16} />
          </a>
          <a
            href={hero.ctaSecondary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-foreground transition hover:border-accent-300 hover:text-accent-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-200 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {hero.ctaSecondary.label}
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="relative"
        aria-hidden
      >
        <div className="glass relative overflow-hidden rounded-3xl border border-white/10 p-8 shadow-2xl shadow-black/30">
          <div className="absolute inset-0 bg-grid opacity-40" />
          <div className="relative space-y-4">
            <p className="text-sm text-foreground/70">Currently</p>
            <h3 className="text-2xl font-semibold text-foreground">
              Engineering resilient data pipelines
            </h3>
            <p className="text-sm text-foreground/70">
              Focused on PySpark, SQL, and MongoDB for analytics-ready data. I
              care about reliable ETL, observability, and collaborating closely
              with ops and product to keep decisions data-driven.
            </p>
            <div className="flex flex-wrap gap-2">
              {["PySpark", "MongoDB", "ETL", "Data Warehousing"].map((tag) => (
                <Badge key={tag} label={tag} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills" eyebrow="What I work with">
      <div className="grid gap-4 md:grid-cols-2">
        <SkillGroup title="Languages" items={skills.languages} />
        <SkillGroup title="Data Engineering" items={skills.dataEngineering} />
        <SkillGroup title="Data Tools" items={skills.dataTools} />
        <SkillGroup title="Processes" items={skills.processes} />
      </div>
    </Section>
  );
}

function SkillGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <Card title={title}>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge key={item} label={item} />
        ))}
      </div>
    </Card>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience" eyebrow="Impact & Teams">
      <div className="space-y-4">
        {experiences.map((exp) => (
          <Card
            key={exp.company}
            title={`${exp.role} · ${exp.company}`}
            meta={exp.period}
          >
            <ul className="list-inside list-disc space-y-1 text-foreground/80">
              {exp.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" title="Education" eyebrow="Foundations">
      <div className="space-y-4">
        {education.map((edu) => (
          <Card
            key={edu.school}
            title={`${edu.degree} · ${edu.school}`}
            meta={edu.period}
          >
            <ul className="list-inside list-disc space-y-1 text-foreground/80">
              {edu.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Projects" eyebrow="Selected work">
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <Card
            key={project.name}
            title={project.name}
            subtitle={project.description}
          >
            <div className="mb-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} label={tag} />
              ))}
            </div>
            <a
              href={project.link}
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent-100 hover:text-accent-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              View project
              <ArrowUpRight size={14} />
            </a>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Certifications() {
  return (
    <Section id="certifications" title="Certifications" eyebrow="Credentials">
      <div className="space-y-4">
        {certifications.map((cert) => (
          <Card
            key={cert.name}
            title={cert.name}
            subtitle={cert.issuer}
          >
            <ul className="list-inside list-disc space-y-1 text-foreground/80">
              {cert.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Involvement() {
  return (
    <Section id="involvement" title="Involvement" eyebrow="Leadership & Events">
      <div className="space-y-4">
        {involvement.map((item) => (
          <Card key={item.name} title={item.name}>
            <ul className="list-inside list-disc space-y-1 text-foreground/80">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" title="Contact" eyebrow="Let’s collaborate">
      <Card title="Get in touch" subtitle="I’m open to roles and consulting.">
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent-500/90 px-5 py-2 text-sm font-semibold text-background shadow-glow transition hover:-translate-y-0.5 hover:bg-accent-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-200 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Mail size={16} />
            Email me
          </a>
          {contact.linkedin && (
            <a
              href={contact.linkedin}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-semibold text-foreground hover:border-accent-300 hover:bg-white/10 hover:text-accent-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-200 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
          )}
          {contact.github && (
            <a
              href={contact.github}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-semibold text-foreground hover:border-accent-300 hover:bg-white/10 hover:text-accent-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-200 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              GitHub
            </a>
          )}
          {contact.phone && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-foreground/90">
              <Phone size={16} />
              <span>Call: {contact.phone}</span>
            </span>
          )}
        </div>
      </Card>
    </Section>
  );
}

