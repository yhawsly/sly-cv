"use client";

import React, { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import styles from "./StarField.module.css";

const STAR_COUNT = 150;

export default function StarField() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const stars = useMemo(() => {
        if (!mounted) return [];
        return Array.from({ length: STAR_COUNT }).map((_, i) => ({
            id: i,
            size: Math.random() * 2 + 1,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 5,
            opacity: Math.random() * 0.5 + 0.3,
        }));
    }, [mounted]);

    if (!mounted) return null;

    return (
        <div className={styles.starContainer}>
            {stars.map((star) => (
                <motion.div
                    key={star.id}
                    className={styles.star}
                    style={{
                        width: star.size,
                        height: star.size,
                        top: star.top,
                        left: star.left,
                        opacity: star.opacity,
                    }}
                    animate={{
                        opacity: [star.opacity, 0.1, star.opacity],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: star.duration,
                        repeat: Infinity,
                        delay: star.delay,
                        ease: "easeInOut",
                    }}
                />
            ))}

            {/* Shooters / Comets */}
            <ShootingStar />
            <ShootingStar delay={4} />
            <ShootingStar delay={8} />
        </div>
    );
}

function ShootingStar({ delay = 0 }) {
    return (
        <motion.div
            initial={{ x: "-100%", y: "-100%", opacity: 0 }}
            animate={{
                x: ["0%", "200%"],
                y: ["0%", "200%"],
                opacity: [0, 1, 0],
            }}
            transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 10 + Math.random() * 10,
                delay: delay,
                ease: "linear",
            }}
            className={styles.shootingStar}
        />
    );
}
