"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className={styles.hero}>
      {/* Background effects */}
      <div className={styles.bgGradient} />
      <div className={styles.bgOrbs}>
        <div className={`${styles.orb} ${styles.orb1}`} />
        <div className={`${styles.orb} ${styles.orb2}`} />
        <div className={`${styles.orb} ${styles.orb3}`} />
      </div>
      <div className={styles.gridOverlay} />

      <div className={`${styles.content} ${isLoaded ? styles.loaded : ""}`}>
        {/* Badge */}
        <div className={styles.badge}>
          <Sparkles size={14} />
          <span>NEW — 3D Customization Studio Now Live</span>
        </div>

        {/* Headline */}
        <h1 className={styles.headline}>
          <span className={styles.line1}>Design Your</span>
          <span className={styles.line2}>
            <span className={styles.accentWord}>Sole</span>
          </span>
          <span className={styles.line3}>Define Your Style</span>
        </h1>

        {/* Subtitle */}
        <p className={styles.subtitle}>
          Create one-of-a-kind sneakers with our interactive 3D studio.
          Choose every color, material, and detail — then watch your
          vision come to life.
        </p>

        {/* CTAs */}
        <div className={styles.ctas}>
          <Link href="/customize" className={styles.primaryCta}>
            <span>Start Customizing</span>
            <ArrowRight size={18} />
          </Link>
          <Link href="/categories" className={styles.secondaryCta}>
            <span>Browse Collections</span>
          </Link>
        </div>

        {/* Stats */}
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>50K+</span>
            <span className={styles.statLabel}>Custom Designs</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNumber}>25+</span>
            <span className={styles.statLabel}>Base Models</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNumber}>100%</span>
            <span className={styles.statLabel}>Handcrafted</span>
          </div>
        </div>
      </div>

      {/* Hero Image / Realistic Sneaker SVG */}
      <div className={`${styles.heroVisual} ${isLoaded ? styles.loaded : ""}`}>
        <div className={styles.shoeContainer}>
          <div className={styles.shoeGlow} />
          <div className={styles.shoePlaceholder}>
            <svg viewBox="0 0 520 300" className={styles.shoeSvg} xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="heroUpperGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="heroSwooshGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff7a3d" />
                  <stop offset="100%" stopColor="#ff5722" />
                </linearGradient>
                <linearGradient id="heroMidsoleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#e2e8f0" />
                </linearGradient>
                <linearGradient id="heroOutsoleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <filter id="heroShadow">
                  <feDropShadow dx="0" dy="12" stdDeviation="16" floodColor="#000" floodOpacity="0.45" />
                </filter>
              </defs>

              <g filter="url(#heroShadow)" transform="translate(40, 20)">
                {/* Outsole */}
                <path
                  d="M40,210 L44,222 Q48,226 60,226 L380,226 Q398,226 408,218 L416,210 Q418,206 414,204 L48,204 Q40,204 40,210 Z"
                  fill="url(#heroOutsoleGrad)"
                />
                {[70, 110, 150, 190, 230, 270, 310, 350, 380].map((x) => (
                  <line key={`htread-${x}`} x1={x} y1="216" x2={x + 6} y2="224" stroke="rgba(0,0,0,0.4)" strokeWidth="2.5" />
                ))}

                {/* Midsole */}
                <path
                  d="M38,168 Q34,174 38,188 L42,204 Q46,208 58,208 L400,208 Q414,208 420,198 L426,180 Q426,170 416,170 L48,170 Q39,170 38,168 Z"
                  fill="url(#heroMidsoleGrad)"
                />
                <line x1="48" y1="174" x2="414" y2="174" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3,3" />
                <text x="74" y="196" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="900" fill="#64748b" letterSpacing="1.5">AIR</text>
                <line x1="112" y1="192" x2="140" y2="192" stroke="#64748b" strokeWidth="2" />

                {/* Upper Quarter & Heel Counter */}
                <path
                  d="M44,170 Q40,140 42,110 Q45,84 62,68 Q78,54 104,54 L128,56 Q150,58 166,72 L200,88 Q230,94 266,102 L316,110 Q332,114 348,128 Q368,144 376,160 L382,170 L44,170 Z"
                  fill="url(#heroUpperGrad)"
                />

                {/* Toe Box (Vamp) */}
                <path
                  d="M316,110 Q342,110 366,124 Q390,136 406,154 L412,170 L316,170 Z"
                  fill="#ffffff"
                />
                {/* Perforation Matrix */}
                {[
                  [336, 124], [350, 128], [364, 134],
                  [340, 138], [354, 142], [368, 148], [380, 156],
                  [344, 152], [358, 156], [372, 162],
                ].map(([dx, dy], i) => (
                  <circle key={`hdot-${i}`} cx={dx} cy={dy} r="1.6" fill="#334155" opacity="0.7" />
                ))}

                {/* Mudguard Band */}
                <path
                  d="M316,170 L316,150 Q348,150 376,160 Q398,166 414,170 Z"
                  fill="url(#heroUpperGrad)"
                />

                {/* Tongue */}
                <path
                  d="M160,70 Q168,42 180,30 Q190,24 206,26 Q218,28 224,40 L234,70 Z"
                  fill="#1e293b"
                />
                <rect x="188" y="32" width="28" height="16" rx="3" fill="#ff5722" />
                <text x="192" y="44" fontSize="7.5" fontWeight="bold" fill="#ffffff">AF1</text>

                {/* Eyestay & Laces */}
                <path d="M164,72 L228,88 L314,114 L310,124 L220,98 L160,78 Z" fill="#0f172a" opacity="0.9" />
                {[
                  [180, 80], [206, 86], [236, 94], [266, 102], [294, 110]
                ].map(([ex, ey], i) => (
                  <circle key={`heye-${i}`} cx={ex} cy={ey} r="3" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
                ))}
                {[
                  [182, 80, 206, 88],
                  [208, 86, 236, 96],
                  [238, 94, 266, 104],
                  [268, 102, 294, 112],
                  [296, 110, 318, 118]
                ].map(([x1, y1, x2, y2], i) => (
                  <line key={`hlace-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ff5722" strokeWidth="5.5" strokeLinecap="round" />
                ))}
                {/* Dubrae */}
                <rect x="306" y="114" width="16" height="8" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.8" />

                {/* Collar */}
                <path d="M66,70 Q82,54 106,54 Q128,54 144,66 Q122,76 104,76 Q82,76 66,70 Z" fill="#0f172a" />

                {/* Heel Tab */}
                <path d="M44,92 Q42,76 52,66 Q64,58 76,58 L72,90 Q58,91 44,92 Z" fill="#ff5722" />

                {/* Sweeping Swoosh */}
                <path
                  d="M84,136 Q120,122 168,118 Q238,112 304,122 Q324,126 338,134 Q316,128 284,124 Q224,120 166,130 Q128,140 102,158 Q92,146 84,136 Z"
                  fill="url(#heroSwooshGrad)"
                />
              </g>
            </svg>
          </div>
          <div className={styles.shadow} />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <span>Scroll to explore</span>
        <ChevronDown size={16} className={styles.scrollIcon} />
      </div>
    </section>
  );
}
