"use client";

import { useState } from "react";
import Link from "next/link";
import { Filter, SlidersHorizontal, Star, ArrowUpRight, Search } from "lucide-react";
import styles from "./categories.module.css";

const categories = ["All", "Lifestyle", "Basketball", "Running", "Retro", "Skateboarding"];

const products = [
  {
    id: "1",
    name: "Air Force 1 Low",
    category: "Lifestyle",
    price: 8495,
    rating: 4.9,
    reviews: 245,
    tag: "Customizable",
    colors: ["#ffffff", "#000000", "#ff6b2c"],
    bgGrad: "linear-gradient(135deg, #1f1f2e 0%, #161623 100%)",
  },
  {
    id: "2",
    name: "Dunk Low Retro",
    category: "Retro",
    price: 7995,
    rating: 4.8,
    reviews: 189,
    tag: "Best Seller",
    colors: ["#dc2626", "#ffffff", "#1e40af"],
    bgGrad: "linear-gradient(135deg, #2d1b4e 0%, #171728 100%)",
  },
  {
    id: "3",
    name: "Air Jordan 1 Mid",
    category: "Basketball",
    price: 12495,
    rating: 5.0,
    reviews: 312,
    tag: "Limited Edition",
    colors: ["#000000", "#dc2626", "#ffffff"],
    bgGrad: "linear-gradient(135deg, #3c1033 0%, #181424 100%)",
  },
  {
    id: "4",
    name: "Air Max 90 Studio",
    category: "Running",
    price: 9995,
    rating: 4.7,
    reviews: 156,
    tag: "Customizable",
    colors: ["#000000", "#22c55e", "#ffffff"],
    bgGrad: "linear-gradient(135deg, #102720 0%, #111a18 100%)",
  },
  {
    id: "5",
    name: "Blazer Mid '77",
    category: "Lifestyle",
    price: 7495,
    rating: 4.8,
    reviews: 98,
    tag: "Trending",
    colors: ["#f5f5dc", "#8b4513", "#000000"],
    bgGrad: "linear-gradient(135deg, #2a241e 0%, #161514 100%)",
  },
  {
    id: "6",
    name: "React Presto X",
    category: "Running",
    price: 10995,
    rating: 4.9,
    reviews: 201,
    tag: "Customizable",
    colors: ["#6366f1", "#ec4899", "#000000"],
    bgGrad: "linear-gradient(135deg, #181836 0%, #10101e 100%)",
  },
  {
    id: "7",
    name: "SB Dunk Low Pro",
    category: "Skateboarding",
    price: 8995,
    rating: 4.9,
    reviews: 175,
    tag: "Customizable",
    colors: ["#f59e0b", "#000000", "#ffffff"],
    bgGrad: "linear-gradient(135deg, #332410 0%, #18140f 100%)",
  },
  {
    id: "8",
    name: "Air Max Plus OG",
    category: "Running",
    price: 11495,
    rating: 4.8,
    reviews: 142,
    tag: "Exclusive",
    colors: ["#ec4899", "#7c3aed", "#000000"],
    bgGrad: "linear-gradient(135deg, #331028 0%, #150c18 100%)",
  },
];

function ProductSneakerSVG({ colors, id }: { colors: string[]; id: string }) {
  const upper = colors[0] || "#1e293b";
  const swoosh = colors[1] || "#ff5722";
  const sole = colors[2] || "#f8fafc";

  return (
    <svg viewBox="0 0 320 180" className={styles.cardSvg} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`cat-up-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={upper} />
          <stop offset="100%" stopColor={upper} stopOpacity="0.85" />
        </linearGradient>
        <filter id={`cat-sh-${id}`}>
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000" floodOpacity="0.4" />
        </filter>
      </defs>
      <g filter={`url(#cat-sh-${id})`} transform="translate(15, 10)">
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
          fill={`url(#cat-up-${id})`}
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
          <circle key={`cpdot-${id}-${i}`} cx={dx} cy={dy} r="1" fill="#334155" opacity="0.6" />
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
          <line key={`csl-${id}-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={swoosh} strokeWidth="3.5" strokeLinecap="round" />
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

export default function CategoriesPage() {
  const [selectedCat, setSelectedCat] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = products.filter((item) => {
    const matchesCat = selectedCat === "All" || item.category === selectedCat;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className={styles.page}>
      {/* Hero Banner */}
      <div className={styles.heroBanner}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>Sneakify Catalog</span>
          <h1 className={styles.heroTitle}>Explore Our <span className={styles.accent}>Collections</span></h1>
          <p className={styles.heroDesc}>
            Choose a iconic silhouette to start customizing or pick a pre-designed classic handcrafted by our studio.
          </p>
        </div>
      </div>

      <div className={styles.container}>
        {/* Filter & Search Bar */}
        <div className={styles.filterBar}>
          {/* Category Tabs */}
          <div className={styles.catTabs}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`${styles.catTab} ${selectedCat === cat ? styles.activeCatTab : ""}`}
                onClick={() => setSelectedCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search & Sort */}
          <div className={styles.filterRight}>
            <div className={styles.searchBox}>
              <Search size={16} className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search sneakers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles.searchInput}
              />
            </div>

            <div className={styles.sortSelect}>
              <SlidersHorizontal size={16} />
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className={styles.grid}>
          {filteredProducts.map((product) => (
            <div key={product.id} className={styles.card}>
              <div className={styles.cardVisual} style={{ background: product.bgGrad }}>
                <span className={styles.tagBadge}>{product.tag}</span>
                <ProductSneakerSVG colors={product.colors} id={product.id} />

                <div className={styles.cardHoverOverlay}>
                  <Link href="/customize" className={styles.overlayBtn}>
                    <span>3D Customize</span>
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>

              <div className={styles.cardContent}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardCategory}>{product.category}</span>
                  <div className={styles.cardRating}>
                    <Star size={12} fill="var(--color-warning)" color="var(--color-warning)" />
                    <span>{product.rating}</span>
                  </div>
                </div>

                <Link href={`/product/${product.id}`} className={styles.cardTitle}>
                  {product.name}
                </Link>

                <div className={styles.cardFooter}>
                  <span className={styles.cardPrice}>₹{product.price.toLocaleString("en-IN")}</span>
                  <div className={styles.colorDots}>
                    {product.colors.map((c, i) => (
                      <span key={i} className={styles.dot} style={{ background: c }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
