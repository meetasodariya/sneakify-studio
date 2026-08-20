"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck } from "lucide-react";
import styles from "./cart.module.css";

const initialCart = [
  {
    id: "1",
    name: "Nike Air Force 1 Low (Custom)",
    specs: "Upper: White | Swoosh: Orange | Midsole: White",
    size: "UK 8",
    price: 8495,
    qty: 1,
    colors: ["#ffffff", "#ff6b2c", "#ffffff"],
  },
  {
    id: "2",
    name: "Dunk Low Retro 'Midnight'",
    specs: "Upper: Black | Swoosh: Gold | Midsole: Black",
    size: "UK 9",
    price: 7995,
    qty: 1,
    colors: ["#111111", "#fbbf24", "#1a1a1a"],
  },
];

function CartSneakerSVG({ colors, id }: { colors: string[]; id: string }) {
  const upper = colors[0] || "#1e293b";
  const swoosh = colors[1] || "#ff5722";
  const sole = colors[2] || "#f8fafc";

  return (
    <svg viewBox="0 0 240 140" className={styles.itemSvg} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id={`cart-sh-${id}`}>
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.4" />
        </filter>
      </defs>
      <g filter={`url(#cart-sh-${id})`} transform="translate(10, 8)">
        {/* Outsole */}
        <path
          d="M24,100 L26,104 Q28,106 34,106 L188,106 Q196,106 200,102 L204,98 Q206,96 204,95 L28,95 Q24,95 24,100 Z"
          fill="#0f172a"
        />
        {/* Midsole */}
        <path
          d="M22,82 Q20,84 22,90 L24,97 Q26,99 30,99 L198,99 Q204,99 208,94 L210,85 Q210,81 206,81 L28,81 Q24,81 22,82 Z"
          fill={sole}
        />
        <text x="38" y="93" fontFamily="system-ui, sans-serif" fontSize="5.5" fontWeight="900" fill="#64748b">AIR</text>

        {/* Upper Quarter */}
        <path
          d="M26,81 Q24,68 25,54 Q27,42 35,34 Q43,27 55,27 L66,28 Q77,29 85,35 L102,43 Q117,46 134,49 L158,54 Q166,55 174,62 Q183,70 188,77 L191,81 L26,81 Z"
          fill={upper}
        />

        {/* Toe Box */}
        <path
          d="M158,54 Q170,54 183,60 Q194,66 201,74 L204,81 L158,81 Z"
          fill="#ffffff"
        />

        {/* Mudguard */}
        <path
          d="M158,81 L158,71 Q174,71 188,76 Q198,79 204,81 Z"
          fill={upper}
          opacity="0.9"
        />

        {/* Tongue */}
        <path
          d="M82,34 Q86,21 92,15 Q97,12 105,13 Q111,14 114,20 L118,34 Z"
          fill={upper}
        />
        <rect x="95" y="15" width="14" height="8" rx="1.5" fill={swoosh} />

        {/* Laces */}
        {[
          [92, 38, 103, 42],
          [105, 42, 117, 46],
          [118, 45, 131, 50],
          [132, 49, 145, 54],
          [146, 53, 157, 56]
        ].map(([x1, y1, x2, y2], i) => (
          <line key={`cartl-${id}-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={swoosh} strokeWidth="2.8" strokeLinecap="round" />
        ))}

        {/* Collar */}
        <path d="M37,34 Q45,26 57,26 Q68,26 76,32 Q65,37 55,37 Q45,37 37,34 Z" fill="#0f172a" />

        {/* Heel Tab */}
        <path d="M26,45 Q25,37 31,31 Q37,28 43,28 L42,43 Q34,44 26,45 Z" fill={swoosh} />

        {/* Swoosh */}
        <path
          d="M46,65 Q63,59 86,56 Q120,53 151,58 Q160,60 166,64 Q155,61 139,59 Q111,57 83,62 Q64,67 53,75 Q49,69 46,65 Z"
          fill={swoosh}
        />
      </g>
    </svg>
  );
}

export default function CartPage() {
  const [items, setItems] = useState(initialCart);

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = subtotal > 0 ? 0 : 0; // Free shipping
  const total = subtotal + shipping;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          Shopping <span className={styles.accent}>Bag</span> ({items.length})
        </h1>

        {items.length === 0 ? (
          <div className={styles.emptyCart}>
            <ShoppingBag size={64} className={styles.emptyIcon} />
            <h2>Your bag is currently empty</h2>
            <p>Start customizing or pick a design from our collections.</p>
            <Link href="/customize" className={styles.exploreBtn}>
              Explore 3D Studio
            </Link>
          </div>
        ) : (
          <div className={styles.cartLayout}>
            {/* Items List */}
            <div className={styles.itemsList}>
              {items.map((item) => (
                <div key={item.id} className={styles.cartItem}>
                  <div className={styles.itemVisual}>
                    <CartSneakerSVG colors={item.colors} id={item.id} />
                  </div>

                  <div className={styles.itemDetails}>
                    <h3 className={styles.itemName}>{item.name}</h3>
                    <p className={styles.itemSpecs}>{item.specs}</p>
                    <span className={styles.itemSize}>Size: {item.size}</span>
                  </div>

                  <div className={styles.itemQty}>
                    <button onClick={() => updateQty(item.id, -1)} className={styles.qtyBtn}>
                      <Minus size={14} />
                    </button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className={styles.qtyBtn}>
                      <Plus size={14} />
                    </button>
                  </div>

                  <div className={styles.itemPrice}>
                    <span>₹{(item.price * item.qty).toLocaleString("en-IN")}</span>
                    <button onClick={() => removeItem(item.id)} className={styles.removeBtn}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className={styles.summaryCard}>
              <h2 className={styles.summaryTitle}>Order Summary</h2>

              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>

              <div className={styles.summaryRow}>
                <span>Estimated Shipping</span>
                <span className={styles.freeText}>FREE</span>
              </div>

              <div className={styles.summaryRow}>
                <span>Taxes</span>
                <span>Included</span>
              </div>

              <div className={styles.divider} />

              <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                <span>Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>

              <button className={styles.checkoutBtn}>
                <span>Proceed to Checkout</span>
                <ArrowRight size={18} />
              </button>

              <div className={styles.secureText}>
                <ShieldCheck size={16} />
                <span>256-bit Encrypted Checkout</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
