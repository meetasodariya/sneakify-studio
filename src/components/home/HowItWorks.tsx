"use client";

import { useRef, useEffect, useState } from "react";
import { Palette, Layers, Package } from "lucide-react";
import styles from "./HowItWorks.module.css";

const steps = [
  {
    icon: Palette,
    number: "01",
    title: "Choose Your Base",
    description:
      "Select from our curated collection of premium sneaker silhouettes. Each model is ready for your personal touch.",
  },
  {
    icon: Layers,
    number: "02",
    title: "Customize Every Detail",
    description:
      "Use our interactive 3D studio to pick colors, materials, and textures for every part of your shoe. See changes in real-time.",
  },
  {
    icon: Package,
    number: "03",
    title: "Order & Wear",
    description:
      "Place your order and our artisans handcraft your one-of-a-kind sneakers. Delivered to your door in premium packaging.",
  },
];

export default function HowItWorks() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${visible ? styles.visible : ""}`}
    >
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.eyebrow}>How It Works</span>
          <h2 className={styles.title}>
            Three Steps to Your <span className={styles.accent}>Dream Kicks</span>
          </h2>
          <p className={styles.subtitle}>
            Our process is simple, fast, and designed to put the creative
            power in your hands.
          </p>
        </div>

        {/* Steps */}
        <div className={styles.stepsGrid}>
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={styles.step}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Step number */}
              <span className={styles.stepNumber}>{step.number}</span>

              {/* Icon */}
              <div className={styles.iconWrapper}>
                <step.icon size={28} className={styles.icon} />
              </div>

              {/* Content */}
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.description}</p>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className={styles.connector} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
