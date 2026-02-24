"use client";

import React from "react";
import Link from "next/link";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className="section-container">
                <div className={styles.content}>
                    <div className={styles.brand}>
                        <Link href="/" className={styles.logo}>
                            <span className="gradient-text">Sylvester</span>Fiagbedzi
                        </Link>
                        <p className={styles.tagline}>
                            Engineering solutions with precision and modern design aesthetics.
                            Built with Next.js & Framer Motion.
                        </p>
                    </div>

                    <div className={styles.links}>
                        <div className={styles.linkGroup}>
                            <h4>Navigation</h4>
                            <ul>
                                <li><a href="#about">About</a></li>
                                <li><a href="#projects">Projects</a></li>
                                <li><a href="#experience">Experience</a></li>
                            </ul>
                        </div>
                        <div className={styles.linkGroup}>
                            <h4>Social</h4>
                            <div className={styles.socialIcons}>
                                <Link href="#" className={styles.socialIcon}><Github size={20} /></Link>
                                <Link href="#" className={styles.socialIcon}><Linkedin size={20} /></Link>
                                <Link href="#" className={styles.socialIcon}><Twitter size={20} /></Link>
                                <Link href="#" className={styles.socialIcon}><Mail size={20} /></Link>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>&copy; {currentYear} DevPortfolio. All rights reserved.</p>
                    <p>Designed and Built with Precision.</p>
                </div>
            </div>
        </footer>
    );
}
