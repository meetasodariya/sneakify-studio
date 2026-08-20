import Link from "next/link";
import { Sparkles, Palette, ShieldCheck, HeartHandshake, ArrowRight } from "lucide-react";
import styles from "./about.module.css";

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className={styles.heroSection}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Our Story</span>
          <h1 className={styles.heroTitle}>
            Redefining Footwear <span className={styles.accent}>Customization</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Sneakify was born out of a passion for self-expression. We blend cutting-edge 3D WebGL technology with artisanal sneaker craftsmanship to bring your vision to life.
          </p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.valuesGrid}>
          <div className={styles.valueCard}>
            <div className={styles.iconBox}>
              <Palette size={28} />
            </div>
            <h3>Infinite Creativity</h3>
            <p>Every element of your shoe can be customized. Choose colors, materials, patterns, and custom engravings in real-time 3D.</p>
          </div>

          <div className={styles.valueCard}>
            <div className={styles.iconBox}>
              <ShieldCheck size={28} />
            </div>
            <h3>Master Craftsmanship</h3>
            <p>Our team of master cobblers and custom artists hand-assemble every pair using premium Italian leathers and durable outsoles.</p>
          </div>

          <div className={styles.valueCard}>
            <div className={styles.iconBox}>
              <HeartHandshake size={28} />
            </div>
            <h3>Ethical & Sustainable</h3>
            <p>Made on-demand. No excess inventory or mass factory waste. Every shoe is produced specifically for the person who designed it.</p>
          </div>
        </div>

        <div className={styles.ctaBox}>
          <h2>Ready to design your signature pair?</h2>
          <Link href="/customize" className={styles.ctaBtn}>
            <span>Open 3D Customizer</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
