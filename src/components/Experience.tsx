"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import styles from "./Experience.module.css";

const items = [
    {
        type: "work",
        title: "Senior Software Engineer",
        company: "Tech Solutions Inc.",
        date: "2023 - Present",
        desc: "Leading a team of 5 engineers in developing a cloud-native data processing platform. Reduced system latency by 40% using optimized caching strategies.",
    },
    {
        type: "work",
        title: "Software Engineer",
        company: "Innovate AI",
        date: "2021 - 2023",
        desc: "Developed and maintained several microservices for a large-scale AI platform. Integrated LLMs for automated sentiment analysis.",
    },
    {
        type: "edu",
        title: "M.S. in Computer Science",
        company: "Standard University",
        date: "2019 - 2021",
        desc: "Specialized in Artificial Intelligence and Distributed Systems. Published research on scalable machine learning algorithms.",
    },
    {
        type: "edu",
        title: "B.S. in Computer Science",
        company: "Tech Institute",
        date: "2015 - 2019",
        desc: "Graduated with honors. Developed an open-source library for distributed data processing for my senior thesis.",
    }
];

export default function Experience() {
    return (
        <section id="experience" className={styles.experience}>
            <div className="section-container">
                {/* Tech Decorations */}
                <div className="tech-corner tech-corner-tl" />
                <div className="tech-corner tech-corner-tr" />
                <div className="tech-corner tech-corner-bl" />
                <div className="tech-corner tech-corner-br" />

                <h2 className={styles.title}>
                    Professional <span className="gradient-text">Journey</span>
                </h2>

                <div className={styles.timeline}>
                    {items.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={`${styles.item} ${item.type === "work" ? styles.work : styles.edu}`}
                        >
                            <div className={styles.dot}>
                                {item.type === "work" ? <Briefcase size={16} /> : <GraduationCap size={16} />}
                            </div>
                            <div className={`${styles.card} glass-card`}>
                                <span className={styles.date}>{item.date}</span>
                                <h3 className={styles.itemTitle}>{item.title}</h3>
                                <span className={styles.company}>{item.company}</span>
                                <p className={styles.desc}>{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
