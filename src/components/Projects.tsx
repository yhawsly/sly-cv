"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Layers } from "lucide-react";
import styles from "./Projects.module.css";

const projects = [
    {
        title: "Quantum Neural Network",
        tags: ["Python", "PyTorch", "Quantum Computing"],
        desc: "A research project exploring the intersection of quantum mechanics and deep learning models for faster convergence.",
        links: { github: "#", external: "#" },
        accent: "indigo",
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "Distributed File System",
        tags: ["Go", "gRPC", "Raft"],
        desc: "A highly available, fault-tolerant distributed file system implementation using the Raft consensus algorithm.",
        links: { github: "#", external: "#" },
        accent: "purple",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "AI-Powered Analytics",
        tags: ["TypeScript", "Next.js", "OpenAI"],
        desc: "Real-time data visualization platform with integrated LLMs for automated insight generation and reporting.",
        links: { github: "#", external: "#" },
        accent: "cyan",
        image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=800"
    }
];

export default function Projects() {
    return (
        <section id="projects" className={`${styles.projects} dots-pattern`}>
            <div className="section-container">
                {/* Tech Decorations */}
                <div className="tech-corner tech-corner-tl" />
                <div className="tech-corner tech-corner-tr" />
                <div className="tech-corner tech-corner-bl" />
                <div className="tech-corner tech-corner-br" />

                <header className={styles.header}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={styles.badges}
                    >
                        <Layers size={16} />
                        <span>Featured Works</span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className={styles.title}
                    >
                        Selected <span className="gradient-text">Projects</span>
                    </motion.h2>
                </header>

                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={`${styles.card} glass-card`}
                            data-accent={project.accent}
                        >
                            <div className={styles.imageWrapper}>
                                <img src={project.image} alt={project.title} className={styles.projectImage} />
                                <div className={styles.imageOverlay} />
                            </div>
                            <div className={styles.cardContent}>
                                <div className={styles.cardHeader}>
                                    <div className={styles.tags}>
                                        {project.tags.map(tag => (
                                            <span key={tag} className={styles.tag}>{tag}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className={styles.cardBody}>
                                    <h3 className={styles.projectTitle}>{project.title}</h3>
                                    <p className={styles.projectDesc}>{project.desc}</p>
                                </div>
                                <div className={styles.cardFooter}>
                                    <div className={styles.links}>
                                        <a href={project.links.github} className={styles.linkIcon}><Github size={20} /></a>
                                        <a href={project.links.external} className={styles.linkIcon}><ExternalLink size={20} /></a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
