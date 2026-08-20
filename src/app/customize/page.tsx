"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft, Share2, Heart, ShoppingBag } from "lucide-react";
import styles from "./customize.module.css";

// Dynamic import for Three.js components (client-only)
const CustomizerCanvas = dynamic(
  () => import("@/components/customizer/CustomizerCanvas"),
  { ssr: false, loading: () => <div className={styles.canvasLoader}>Loading 3D Studio...</div> }
);
const CustomizerControls = dynamic(
  () => import("@/components/customizer/CustomizerControls"),
  { ssr: false }
);

export default function CustomizePage() {
  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Link href="/categories" className={styles.backLink}>
            <ArrowLeft size={16} />
          </Link>
          <div>
            <h1 className={styles.modelName}>Nike Air Force 1 Low</h1>
            <span className={styles.subtitle}>By You</span>
          </div>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.price}>₹8,495</span>
        </div>
      </div>

      {/* Main Content — Split View */}
      <div className={styles.splitView}>
        {/* 3D Canvas — Left (70%) */}
        <div className={styles.canvasPanel}>
          <CustomizerCanvas />
        </div>

        {/* Controls — Right (30%) */}
        <div className={styles.controlsPanel}>
          <CustomizerControls />
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <div className={styles.bottomLeft}>
          <button className={styles.iconActionBtn} title="Share Design">
            <Share2 size={16} />
          </button>
          <button className={styles.iconActionBtn} title="Save to Wishlist">
            <Heart size={16} />
          </button>
        </div>
        <div className={styles.bottomActions}>
          <button className={styles.saveBtn}>Save Design</button>
          <button className={styles.addToCartBtn}>
            <ShoppingBag size={16} />
            <span>Add to Bag — ₹8,495</span>
          </button>
        </div>
      </div>
    </div>
  );
}
