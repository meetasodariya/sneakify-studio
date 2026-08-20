"use client";

import { useRef, useEffect, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    id: 1,
    name: "Aarav Patel",
    role: "Sneaker Collector",
    avatar: "AP",
    rating: 5,
    text: "The 3D customizer is insane! I designed a pair of AF1s that look exactly like what I imagined. The quality of the final product was premium — better than expected.",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Fashion Blogger",
    avatar: "PS",
    rating: 5,
    text: "Sneakify has completely changed how I think about footwear. Being able to see my design in real-time 3D before ordering gives me so much confidence. My followers love the custom kicks!",
  },
  {
    id: 3,
    name: "Rohan Mehta",
    role: "Graphic Designer",
    avatar: "RM",
    rating: 5,
    text: "As a designer, I appreciate the attention to detail. The material options feel realistic and the color accuracy is spot-on. Already ordered my third pair!",
  },
  {
    id: 4,
    name: "Ananya Singh",
    role: "Athlete",
    avatar: "AS",
    rating: 4,
    text: "Got custom training shoes that match my team colors perfectly. The process was smooth and delivery was faster than expected. Will definitely order again!",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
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

  const next = () =>
    setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setActive(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${visible ? styles.visible : ""}`}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 className={styles.title}>
            What Our <span className={styles.accent}>Creators</span> Say
          </h2>
        </div>

        <div className={styles.carousel}>
          {/* Quote icon */}
          <Quote size={48} className={styles.quoteIcon} />

          {/* Content */}
          <div className={styles.testimonialContent}>
            <p className={styles.text}>
              {testimonials[active].text}
            </p>

            {/* Rating */}
            <div className={styles.stars}>
              {Array.from({ length: testimonials[active].rating }).map(
                (_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={styles.star}
                  />
                )
              )}
            </div>

            {/* Author */}
            <div className={styles.author}>
              <div className={styles.avatar}>
                {testimonials[active].avatar}
              </div>
              <div>
                <p className={styles.authorName}>
                  {testimonials[active].name}
                </p>
                <p className={styles.authorRole}>
                  {testimonials[active].role}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className={styles.nav}>
            <button onClick={prev} className={styles.navBtn}>
              <ChevronLeft size={20} />
            </button>
            <div className={styles.dots}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${
                    i === active ? styles.dotActive : ""
                  }`}
                  onClick={() => setActive(i)}
                />
              ))}
            </div>
            <button onClick={next} className={styles.navBtn}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
