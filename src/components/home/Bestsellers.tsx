"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingBag, Star, ArrowUpRight } from "lucide-react";
import styles from "./Bestsellers.module.css";

const bestsellers = [
  {
    id: 1,
    name: "Air Force 1 Custom",
    category: "Lifestyle",
    price: "₹8,495",
    rating: 4.9,
    reviews: 245,
    colors: ["#ffffff", "#000000", "#ff6b2c"],
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
  },
  {
    id: 2,
    name: "Dunk Low Studio",
    category: "Retro",
    price: "₹7,995",
    rating: 4.8,
    reviews: 189,
    colors: ["#dc2626", "#ffffff", "#1e40af"],
    gradient: "linear-gradient(135deg, #2d1b69 0%, #11998e 100%)",
  },
  {
    id: 3,
    name: "Jordan 1 Mid Pro",
    category: "Basketball",
    price: "₹12,495",
    rating: 5.0,
    reviews: 312,
    colors: ["#000000", "#dc2626", "#ffffff"],
    gradient: "linear-gradient(135deg, #3c1053 0%, #ad5389 100%)",
  },
  {
    id: 4,
    name: "Air Max 90 Custom",
    category: "Running",
    price: "₹9,995",
    rating: 4.7,
    reviews: 156,
    colors: ["#000000", "#22c55e", "#ffffff"],
    gradient: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
  },
  {
    id: 5,
    name: "Blazer Mid Studio",
    category: "Lifestyle",
    price: "₹7,495",
    rating: 4.8,
    reviews: 98,
    colors: ["#f5f5dc", "#8b4513", "#000000"],
    gradient: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
  },
  {
    id: 6,
    name: "React Presto X",
    category: "Running",
    price: "₹10,995",
    rating: 4.9,
    reviews: 201,
    colors: ["#6366f1", "#ec4899", "#000000"],
    gradient: "linear-gradient(135deg, #0c0c1d 0%, #1e1b4b 100%)",
  },
];

function SneakerCardSVG({ colors, id }: { colors: string[]; id: number }) {
  const upper = colors[0] || "#1e293b";
  const swoosh = colors[1] || "#ff5722";
  const sole = colors[2] || "#f8fafc";

  return (
    <svg viewBox="0 0 320 180" className={styles.cardSvg} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`bs-upper-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={upper} />
          <stop offset="100%" stopColor={upper} stopOpacity="0.85" />
        </linearGradient>
        <filter id={`bs-sh-${id}`}>
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000" floodOpacity="0.4" />
        </filter>
      </defs>
      <g filter={`url(#bs-sh-${id})`} transform="translate(15, 10)">
        {/* Outsole */}
        <path
          d="M32,130 L34,136 Q36,138 44,138 L246,138 Q256,138 262,133 L268,128 Q270,126 268,124 L36,124 Q32,124 32,130 Z"
          fill="#0f172a"
        />
        {/* Midsole */}
        <path
          d="M30,106 Q28,109 30,116 L32,126 Q34,128 40,128 L258,128 Q266,128 270,122 L274,110 Q274,105 268,105 L36,105 Q31,105 30,106 Z"
          fill={sole}
        />
        <line x1="36" y1="108" x2="266" y2="108" stroke="#94a3b8" strokeWidth="0.8" strokeDasharray="2,2" />
        <text x="50" y="120" fontFamily="system-ui, sans-serif" fontSize="7.5" fontWeight="900" fill="#64748b" letterSpacing="1">AIR</text>
        <line x1="72" y1="118" x2="88" y2="118" stroke="#64748b" strokeWidth="1.2" />

        {/* Upper Quarter & Heel Counter */}
        <path
          d="M34,105 Q32,88 33,70 Q35,54 46,44 Q56,35 72,35 L86,36 Q100,37 110,46 L132,56 Q152,60 174,64 L206,70 Q216,72 226,80 Q238,90 244,100 L248,105 L34,105 Z"
          fill={`url(#bs-upper-${id})`}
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
          <circle key={`bspdot-${id}-${i}`} cx={dx} cy={dy} r="1" fill="#334155" opacity="0.6" />
        ))}

        {/* Mudguard */}
        <path
          d="M206,105 L206,92 Q226,92 244,98 Q258,102 268,105 Z"
          fill={upper}
          opacity="0.9"
        />

        {/* Tongue */}
        <path
          d="M106,44 Q112,27 120,20 Q126,16 136,17 Q144,18 148,26 L154,44 Z"
          fill={upper}
        />
        <rect x="124" y="20" width="18" height="10" rx="2" fill={swoosh} />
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
          <line key={`bsl-${id}-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={swoosh} strokeWidth="3.5" strokeLinecap="round" />
        ))}
        {/* Dubrae */}
        <rect x="196" y="70" width="10" height="5" rx="1" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.5" />

        {/* Collar */}
        <path d="M48,44 Q58,34 74,34 Q88,34 98,41 Q84,48 72,48 Q58,48 48,44 Z" fill="#0f172a" />

        {/* Heel Tab */}
        <path d="M34,58 Q33,48 40,41 Q48,36 56,36 L54,56 Q44,57 34,58 Z" fill={swoosh} />

        {/* Swoosh */}
        <path
          d="M60,84 Q82,76 112,73 Q156,69 196,75 Q208,78 216,83 Q202,79 182,77 Q144,74 108,81 Q84,87 70,98 Q64,90 60,84 Z"
          fill={swoosh}
        />
      </g>
    </svg>
  );
}

export default function Bestsellers() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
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
            <span className={styles.eyebrow}>Top Picks</span>
            <h2 className={styles.title}>
              Best <span className={styles.accent}>Sellers</span>
            </h2>
          </div>
          <Link href="/categories?sort=popular" className={styles.viewAll}>
            Shop all bestsellers
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {bestsellers.map((item, index) => (
            <Link
              href={`/product/${item.id}`}
              key={item.id}
              className={styles.card}
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              {/* Visual */}
              <div
                className={styles.cardVisual}
                style={{ background: item.gradient }}
              >
                <SneakerCardSVG colors={item.colors} id={item.id} />
                <div className={styles.quickCustomize}>
                  <span>Customize</span>
                  <ArrowUpRight size={14} />
                </div>
              </div>

              {/* Info */}
              <div className={styles.cardInfo}>
                <span className={styles.cardCategory}>{item.category}</span>
                <h3 className={styles.cardName}>{item.name}</h3>
                <div className={styles.cardBottom}>
                  <span className={styles.cardPrice}>{item.price}</span>
                  <div className={styles.rating}>
                    <Star size={12} className={styles.starIcon} />
                    <span>{item.rating}</span>
                    <span className={styles.reviewCount}>
                      ({item.reviews})
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
