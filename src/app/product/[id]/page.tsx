"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, ShieldCheck, Truck, RefreshCw, Palette, ShoppingBag, ArrowLeft } from "lucide-react";
import styles from "./product.module.css";

const sizes = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"];

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const [selectedSize, setSelectedSize] = useState("UK 8");
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Link href="/categories" className={styles.backLink}>
          <ArrowLeft size={16} />
          <span>Back to Catalog</span>
        </Link>

        <div className={styles.productLayout}>
          {/* Left: Gallery Visual */}
          <div className={styles.gallerySection}>
            <div className={styles.mainVisual}>
              <svg viewBox="0 0 320 180" className={styles.productSvg} xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="prodSwoosh" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff6b2c" />
                    <stop offset="100%" stopColor="#ea580c" />
                  </linearGradient>
                  <filter id="prodDrop" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000000" floodOpacity="0.5" />
                  </filter>
                </defs>
                <g filter="url(#prodDrop)" transform="translate(15, 10)">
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

                  {/* Upper quarter */}
                  <path
                    d="M34,105 Q32,88 33,70 Q35,54 46,44 Q56,35 72,35 L86,36 Q100,37 110,46 L132,56 Q152,60 174,64 L206,70 Q216,72 226,80 Q238,90 244,100 L248,105 L34,105 Z"
                    fill="#1e293b"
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
                    <circle key={`pdot-${i}`} cx={dx} cy={dy} r="1" fill="#334155" opacity="0.7" />
                  ))}

                  {/* Mudguard */}
                  <path
                    d="M206,105 L206,92 Q226,92 244,98 Q258,102 268,105 Z"
                    fill="#1e293b"
                  />

                  {/* Tongue & Tag */}
                  <path
                    d="M106,44 Q112,27 120,20 Q126,16 136,17 Q144,18 148,26 L154,44 Z"
                    fill="#1e293b"
                  />
                  <rect x="124" y="20" width="18" height="10" rx="2" fill="#ff6b2c" />
                  <text x="126" y="27" fontSize="4.5" fontWeight="bold" fill="#ffffff">AF1</text>

                  {/* Eyestay & Laces */}
                  <path d="M108,46 L148,56 L204,72 L202,78 L144,62 L106,50 Z" fill="#1e293b" opacity="0.8" />
                  {[
                    [120, 50, 134, 55],
                    [136, 54, 152, 60],
                    [154, 59, 170, 65],
                    [172, 64, 188, 70],
                    [190, 69, 204, 73]
                  ].map(([x1, y1, x2, y2], i) => (
                    <line key={`pl-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ff6b2c" strokeWidth="3.5" strokeLinecap="round" />
                  ))}
                  {/* Dubrae */}
                  <rect x="196" y="70" width="10" height="5" rx="1" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.5" />

                  {/* Collar */}
                  <path d="M48,44 Q58,34 74,34 Q88,34 98,41 Q84,48 72,48 Q58,48 48,44 Z" fill="#0f172a" />

                  {/* Heel Tab */}
                  <path d="M34,58 Q33,48 40,41 Q48,36 56,36 L54,56 Q44,57 34,58 Z" fill="#ff6b2c" />

                  {/* Swoosh */}
                  <path
                    d="M60,84 Q82,76 112,73 Q156,69 196,75 Q208,78 216,83 Q202,79 182,77 Q144,74 108,81 Q84,87 70,98 Q64,90 60,84 Z"
                    fill="url(#prodSwoosh)"
                  />
                </g>
              </svg>
            </div>
            <div className={styles.thumbsGrid}>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`${styles.thumb} ${i === 1 ? styles.activeThumb : ""}`}>
                  <span className={styles.thumbLabel}>Angle {i}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className={styles.infoSection}>
            <div className={styles.header}>
              <span className={styles.badge}>Best Seller</span>
              <h1 className={styles.title}>Nike Air Force 1 Low '50 Year Edition'</h1>
              <div className={styles.ratingRow}>
                <div className={styles.stars}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} fill="var(--color-warning)" color="var(--color-warning)" />
                  ))}
                </div>
                <span className={styles.ratingText}>4.9 (245 Reviews)</span>
              </div>
              <div className={styles.priceRow}>
                <span className={styles.price}>₹8,495</span>
                <span className={styles.taxText}>Inclusive of all taxes</span>
              </div>
            </div>

            {/* Description */}
            <p className={styles.description}>
              The radiance lives on in the Nike Air Force 1 Low, the basketball icon that puts a fresh spin on what you know best: crisp leather, bold colors, and the perfect amount of flash to make you shine.
            </p>

            {/* Size Selector */}
            <div className={styles.sizeSection}>
              <div className={styles.sizeHeader}>
                <span>Select Size (UK)</span>
                <a href="#" className={styles.guideLink}>Size Guide</a>
              </div>
              <div className={styles.sizeGrid}>
                {sizes.map((size) => (
                  <button
                    key={size}
                    className={`${styles.sizeBtn} ${selectedSize === size ? styles.selectedSize : ""}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className={styles.actionButtons}>
              <Link href="/customize" className={styles.customizeBtn}>
                <Palette size={18} />
                <span>Customize this in 3D</span>
              </Link>
              <button
                className={`${styles.cartBtn} ${addedToCart ? styles.addedBtn : ""}`}
                onClick={handleAddToCart}
              >
                <ShoppingBag size={18} />
                <span>{addedToCart ? "Added to Cart!" : "Add to Cart"}</span>
              </button>
            </div>

            {/* Features list */}
            <div className={styles.featuresList}>
              <div className={styles.featureItem}>
                <Truck size={18} className={styles.featureIcon} />
                <div>
                  <h4>Free Express Shipping</h4>
                  <p>Delivered in 3-5 business days across India.</p>
                </div>
              </div>
              <div className={styles.featureItem}>
                <ShieldCheck size={18} className={styles.featureIcon} />
                <div>
                  <h4>100% Authentic Guarantee</h4>
                  <p>Handcrafted by certified Sneakify customizers.</p>
                </div>
              </div>
              <div className={styles.featureItem}>
                <RefreshCw size={18} className={styles.featureIcon} />
                <div>
                  <h4>Easy 14-Day Returns</h4>
                  <p>Hassle-free replacement policy.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
