"use client";

import React from "react";
import { motion } from "framer-motion";
import styles from "./BackgroundGlow.module.css";

export default function BackgroundGlow() {
    return (
        <div className={styles.glowContainer}>
            <div className="scanline" />
            <motion.div
                animate={{
                    x: [0, 100, 0],
                    y: [0, 50, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className={`${styles.glow} ${styles.glow1}`}
            />
            <motion.div
                animate={{
                    x: [0, -100, 0],
                    y: [0, 80, 0],
                    scale: [1, 1.3, 1],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className={`${styles.glow} ${styles.glow2}`}
            />
            <motion.div
                animate={{
                    x: [0, 50, 0],
                    y: [0, -100, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className={`${styles.glow} ${styles.glow3}`}
            />
        </div>
    );
}
