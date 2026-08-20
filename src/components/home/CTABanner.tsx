"use client";

import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import styles from "./CTABanner.module.css";

export default function CTABanner() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.banner}>
          {/* Glow orbs */}
          <div className={styles.orb1} />
          <div className={styles.orb2} />

          <div className={styles.content}>
            <div className={styles.badge}>
              <Zap size={14} />
              <span>Limited Edition</span>
            </div>
            <h2 className={styles.title}>
              Ready to Create Something <span className={styles.accent}>Unique</span>?
            </h2>
            <p className={styles.subtitle}>
              Our 3D customization studio is waiting for your creativity.
              Design your dream sneakers in minutes.
            </p>
            <div className={styles.ctas}>
              <Link href="/customize" className={styles.primaryCta}>
                <span>Open 3D Studio</span>
                <ArrowRight size={18} />
              </Link>
              <Link href="/categories" className={styles.secondaryCta}>
                Browse Collection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
