"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Terminal, Download } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className={styles.badge}
                >
                    <Terminal size={14} className={styles.terminalIcon} />
                    <span>Software Engineer</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className={styles.title}
                >
                    <span className="gradient-text">Sylvester Fiagbedzi</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className={styles.description}
                >
                    Passionate software engineer specializing in distributed systems,
                    AI integration, and high-performance web architectures. Turning
                    complex problems into elegant, efficient code.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className={styles.actions}
                >
                    <a href="#projects" className={styles.btnPrimary}>
                        Explore Projects <ArrowRight size={20} />
                    </a>
                    <a href="/resume.pdf" download className={styles.btnSecondary}>
                        <Download size={18} /> Download CV
                    </a>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className={styles.visual}
            >
                <div className={styles.blob} />
                <div className={`${styles.glassCard} glass-card`}>
                    <pre className={styles.codeBlock}>
                        <code>{`class Solution:
  def build_future(self):
    problems = self.analyze()
    solutions = self.solve(problems)
    return solutions.deploy()`}</code>
                    </pre>
                </div>
            </motion.div>

            <div className={styles.scrollIndicator}>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className={styles.dot}
                />
            </div>
        </section>
    );
}
