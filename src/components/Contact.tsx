"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import styles from "./Contact.module.css";

export default function Contact() {
    const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("submitting");
        setTimeout(() => setStatus("success"), 2000);
    };

    return (
        <section id="contact" className={`${styles.contact} dots-pattern`}>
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
                        className={styles.info}
                    >
                        <h2 className={styles.title}>
                            Let's <span className="gradient-text">Collaborate</span>
                        </h2>
                        <p className={styles.subtitle}>
                            Whether you have a project in mind or just want to say hello,
                            feel free to reach out. I'm always open to new opportunities.
                        </p>

                        <div className={styles.contactDetails}>
                            <div className={styles.detailItem}>
                                <div className={styles.iconWrapper}><Mail size={20} /></div>
                                <div>
                                    <label>Email</label>
                                    <p>slyyhaw@gmail.com</p>
                                </div>
                            </div>
                            <div className={styles.detailItem}>
                                <div className={styles.iconWrapper}><MapPin size={20} /></div>
                                <div>
                                    <label>Location</label>
                                    <p>Ho, Ghana</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className={`${styles.formWrapper} glass-card`}
                    >
                        <AnimatePresence mode="wait">
                            {status === "success" ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className={styles.successState}
                                >
                                    <CheckCircle2 size={64} className={styles.successIcon} />
                                    <h3>Message Sent!</h3>
                                    <p>Thank you for reaching out. I'll get back to you soon.</p>
                                    <button onClick={() => setStatus("idle")} className={styles.resetBtn}>
                                        Send Another
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key="form"
                                    exit={{ opacity: 0, y: -20 }}
                                    onSubmit={handleSubmit}
                                    className={styles.form}
                                >
                                    <div className={styles.inputGroup}>
                                        <input type="text" required placeholder="Name" />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <input type="email" required placeholder="Email" />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <textarea required placeholder="Message" rows={5}></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        className={styles.submitBtn}
                                        disabled={status === "submitting"}
                                    >
                                        {status === "submitting" ? "Sending..." : "Send Message"}
                                        <Send size={18} />
                                    </button>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
