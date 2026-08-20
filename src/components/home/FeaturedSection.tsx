"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./FeaturedSection.module.css";

const featured = [
  {
    id: 1,
    name: "Midnight Blaze",
    description: "All-black upper with fiery orange swoosh",
    colors: ["#0a0a0a", "#ff6b2c", "#1a1a1a"],
    price: "₹8,495",
  },
  {
    id: 2,
    name: "Arctic Frost",
    description: "Ice white body with glacier blue accents",
    colors: ["#f0f0f0", "#93c5fd", "#e2e8f0"],
    price: "₹7,995",
  },
  {
    id: 3,
    name: "Royal Velvet",
    description: "Deep purple suede with gold detailing",
    colors: ["#581c87", "#fbbf24", "#4c1d95"],
    price: "₹9,995",
  },
  {
    id: 4,
    name: "Neon Rush",
    description: "Electric green and pink colorblock",
    colors: ["#22c55e", "#ec4899", "#000000"],
    price: "₹8,495",
  },
];

function SneakerSVG({ upperColor, swooshColor, accentColor, id }: { upperColor: string; swooshColor: string; accentColor: string; id: number }) {
  return (
    <svg viewBox="0 0 320 180" className={styles.cardSvg} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`upper-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={upperColor} />
          <stop offset="100%" stopColor={upperColor} stopOpacity="0.85" />
        </linearGradient>
        <filter id={`cardSh-${id}`}>
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000" floodOpacity="0.4" />
        </filter>
      </defs>
      <g filter={`url(#cardSh-${id})`} transform="translate(15, 10)">
        {/* Outsole */}
        <path
          d="M32,130 L34,136 Q36,138 44,138 L246,138 Q256,138 262,133 L268,128 Q270,126 268,124 L36,124 Q32,124 32,130 Z"
          fill="#0f172a"
        />
        {/* Midsole */}
        <path
          d="M30,106 Q28,109 30,116 L32,126 Q34,128 40,128 L258,128 Q266,128 270,122 L274,110 Q274,105 268,105 L36,105 Q31,105 30,106 Z"
          fill="#f8fafc"
        />
        <line x1="36" y1="108" x2="266" y2="108" stroke="#94a3b8" strokeWidth="0.8" strokeDasharray="2,2" />
        <text x="50" y="120" fontFamily="system-ui, sans-serif" fontSize="7.5" fontWeight="900" fill="#64748b" letterSpacing="1">AIR</text>
        <line x1="72" y1="118" x2="88" y2="118" stroke="#64748b" strokeWidth="1.2" />

        {/* Upper Quarter & Heel Counter */}
        <path
          d="M34,105 Q32,88 33,70 Q35,54 46,44 Q56,35 72,35 L86,36 Q100,37 110,46 L132,56 Q152,60 174,64 L206,70 Q216,72 226,80 Q238,90 244,100 L248,105 L34,105 Z"
          fill={`url(#upper-${id})`}
        />

        {/* Toe Box */}
        <path
          d="M206,70 Q222,70 238,78 Q252,86 262,96 L266,105 L206,105 Z"
          fill="#ffffff"
        />
        {/* Perforations */}
        {[
          [218, 78], [226, 80], [234, 84],
          [220, 86], [228, 88], [236, 92], [244, 96],
          [222, 94], [230, 96], [238, 100],
        ].map(([dx, dy], i) => (
          <circle key={`pdot-${id}-${i}`} cx={dx} cy={dy} r="1" fill="#334155" opacity="0.6" />
        ))}

        {/* Mudguard */}
        <path
          d="M206,105 L206,92 Q226,92 244,98 Q258,102 268,105 Z"
          fill={accentColor || upperColor}
          opacity="0.9"
        />

        {/* Tongue */}
        <path
          d="M106,44 Q112,27 120,20 Q126,16 136,17 Q144,18 148,26 L154,44 Z"
          fill={upperColor}
        />
        <rect x="124" y="20" width="18" height="10" rx="2" fill={swooshColor} />
        <text x="126" y="27" fontSize="4.5" fontWeight="bold" fill="#ffffff">AF1</text>

        {/* Eyestay & Laces */}
        <path d="M108,46 L148,56 L204,72 L202,78 L144,62 L106,50 Z" fill="#1e293b" opacity="0.75" />
        {[
          [120, 50, 134, 55],
          [136, 54, 152, 60],
          [154, 59, 170, 65],
          [172, 64, 188, 70],
          [190, 69, 204, 73]
        ].map(([x1, y1, x2, y2], i) => (
          <line key={`fl-${id}-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={swooshColor} strokeWidth="3.5" strokeLinecap="round" />
        ))}
        {/* Dubrae */}
        <rect x="196" y="70" width="10" height="5" rx="1" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.5" />

        {/* Collar */}
        <path d="M48,44 Q58,34 74,34 Q88,34 98,41 Q84,48 72,48 Q58,48 48,44 Z" fill="#0f172a" />

        {/* Heel Tab */}
        <path d="M34,58 Q33,48 40,41 Q48,36 56,36 L54,56 Q44,57 34,58 Z" fill={swooshColor} />

        {/* Swoosh */}
        <path
          d="M60,84 Q82,76 112,73 Q156,69 196,75 Q208,78 216,83 Q202,79 182,77 Q144,74 108,81 Q84,87 70,98 Q64,90 60,84 Z"
          fill={swooshColor}
        />
      </g>
    </svg>
  );
}

export default function FeaturedSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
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
          <div>
            <span className={styles.eyebrow}>Featured Designs</span>
            <h2 className={styles.title}>
              Community <span className={styles.accent}>Creations</span>
            </h2>
          </div>
          <Link href="/categories" className={styles.viewAll}>
            View all designs
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Cards */}
        <div className={styles.grid}>
          {featured.map((item, index) => (
            <Link
              href="/customize"
              key={item.id}
              className={styles.card}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Card visual */}
              <div className={styles.cardVisual}>
                <div
                  className={styles.cardBg}
                  style={{
                    background: `linear-gradient(135deg, ${item.colors[0]}22, ${item.colors[1]}33)`,
                  }}
                />
                <SneakerSVG
                  upperColor={item.colors[0]}
                  swooshColor={item.colors[1]}
                  accentColor={item.colors[2]}
                  id={item.id}
                />
              </div>

              {/* Card info */}
              <div className={styles.cardInfo}>
                <div className={styles.cardTop}>
                  <h3 className={styles.cardName}>{item.name}</h3>
                  <span className={styles.cardPrice}>{item.price}</span>
                </div>
                <p className={styles.cardDesc}>{item.description}</p>
                <div className={styles.cardColors}>
                  {item.colors.map((color, i) => (
                    <span
                      key={i}
                      className={styles.colorDot}
                      style={{ background: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Hover arrow */}
              <div className={styles.cardArrow}>
                <ArrowUpRight size={18} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
