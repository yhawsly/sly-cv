"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Globe2, Cpu, Database } from "lucide-react";
import styles from "./About.module.css";

const skills = [
    { icon: <Code2 size={24} />, name: "Frontend", level: "Expert", desc: "React, Next.js, TypeScript" },
    { icon: <Database size={24} />, name: "Backend", level: "Advanced", desc: "Node.js, PostgreSQL, Redis" },
    { icon: <Cpu size={24} />, name: "System Design", level: "Expert", desc: "Distributed Systems, Microservices" },
    { icon: <Globe2 size={24} />, name: "Cloud", level: "Advanced", desc: "AWS, Docker, Kubernetes" },
];

export default function About() {
    return (
        <section id="about" className={styles.about}>
            <div className="section-container">
                {/* Tech Decorations */}
                <div className="tech-corner tech-corner-tl" />
                <div className="tech-corner tech-corner-tr" />
                <div className="tech-corner tech-corner-bl" />
                <div className="tech-corner tech-corner-br" />

                <div className={styles.grid}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className={styles.text}
                    >
                        <h2 className={styles.sectionTitle}>
                            <span className="gradient-text">About</span> Me
                        </h2>
                        <p className={styles.paragraph}>
                            Hello! I'm a passionate Software Engineer with a strong foundation in
                            Computer Science. I thrive on building complex, scalable systems that
                            solve real-world problems. My approach combines rigorous engineering
                            principles with modern design aesthetics.
                        </p>
                        <p className={styles.paragraph}>
                            With a background in both academic research and industry practice, I
                            bring a unique perspective to every project I undertake. I'm constantly
                            exploring new technologies and methodologies to stay at the forefront
                            of the ever-evolving tech landscape.
                        </p>
                    </motion.div>

                    <div className={styles.skillsGrid}>
                        {skills.map((skill, index) => (
                            <motion.div
                                key={skill.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`${styles.skillCard} glass-card`}
                            >
                                <div className={styles.skillIcon}>{skill.icon}</div>
                                <h3 className={styles.skillName}>{skill.name}</h3>
                                <span className={styles.skillLevel}>{skill.level}</span>
                                <p className={styles.skillDesc}>{skill.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
