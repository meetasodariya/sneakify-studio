"use client";

import { useSnapshot } from "valtio";
import {
  customizerState,
  presetColors,
  materialOptions,
  partLabels,
} from "@/store/customizer";
import { Check, Sparkles, Type, Sliders, RefreshCw, ChevronRight } from "lucide-react";
import styles from "./CustomizerControls.module.css";

export default function CustomizerControls() {
  const snap = useSnapshot(customizerState);
  const activePartKey = snap.activePart;

  const setPartColor = (colorHex: string) => {
    if (!customizerState.parts[activePartKey]) {
      customizerState.parts[activePartKey] = { color: colorHex, material: "leather" };
    } else {
      customizerState.parts[activePartKey].color = colorHex;
    }
  };

  const setPartMaterial = (material: any) => {
    if (customizerState.parts[activePartKey]) {
      customizerState.parts[activePartKey].material = material;
    }
  };

  const randomizeColors = () => {
    Object.keys(snap.parts).forEach((partKey) => {
      const randomColor =
        presetColors[Math.floor(Math.random() * presetColors.length)].value;
      if (customizerState.parts[partKey]) {
        customizerState.parts[partKey].color = randomColor;
      }
    });
  };

  return (
    <div className={styles.controlsWrapper}>
      {/* Top Header */}
      <div className={styles.controlsHeader}>
        <div className={styles.headerTitle}>
          <Sliders size={16} className={styles.headerIcon} />
          <span>Customize</span>
        </div>
        <button
          className={styles.randomizeBtn}
          onClick={randomizeColors}
          title="Randomize Colors"
        >
          <RefreshCw size={13} />
          <span>Randomize</span>
        </button>
      </div>

      {/* Mini Sneaker Preview — Authentic Seamless Nike AF-1 Profile */}
      <div className={styles.miniPreview}>
        <svg
          viewBox="0 0 300 150"
          className={styles.miniSvg}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="previewGlow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.4" />
            </filter>
          </defs>

          <g filter="url(#previewGlow)" transform="translate(10, 5)">
            {/* 1. OUTSOLE (Rubber Bottom) */}
            <path
              d="M32,124 L34,130 Q36,132 44,132 L246,132 Q256,132 262,127 L268,122 Q270,120 268,118 L36,118 Q32,118 32,124 Z"
              fill={snap.parts.outsole?.color || "#0F172A"}
              onClick={() => (customizerState.activePart = "outsole")}
              style={{ cursor: "pointer" }}
            />
            {/* Outsole Tread Notches */}
            {[50, 75, 100, 125, 150, 175, 200, 225, 245].map((x) => (
              <line
                key={`tread-${x}`}
                x1={x}
                y1="126"
                x2={x + 4}
                y2="132"
                stroke="rgba(0,0,0,0.3)"
                strokeWidth="1.5"
              />
            ))}

            {/* 2. MIDSOLE (AF-1 Platform Sole with AIR badge) */}
            <path
              d="M30,102 Q28,105 30,112 L32,120 Q34,122 40,122 L258,122 Q266,122 270,116 L274,106 Q274,101 268,101 L36,101 Q31,101 30,102 Z"
              fill={snap.parts.midsole?.color || "#FAFAFA"}
              onClick={() => (customizerState.activePart = "midsole")}
              style={{ cursor: "pointer" }}
            />
            <path
              d="M36,104 L266,104"
              stroke="#64748B"
              strokeWidth="0.8"
              strokeDasharray="2,2"
              opacity="0.6"
            />
            <text
              x="52"
              y="115"
              fontFamily="system-ui, sans-serif"
              fontSize="7"
              fontWeight="900"
              fill="#64748B"
              letterSpacing="1"
            >
              AIR
            </text>
            <line x1="72" y1="113" x2="88" y2="113" stroke="#64748B" strokeWidth="1.2" />

            {/* 3. TONGUE (Padded tongue rising from eyestay) */}
            <path
              d="M106,58 Q112,32 122,22 Q128,16 138,17 Q146,18 152,28 L158,58 Z"
              fill={snap.parts.tongue?.color || "#1E293B"}
              onClick={() => (customizerState.activePart = "tongue")}
              style={{ cursor: "pointer" }}
            />
            {/* Tongue Brand Tag */}
            <rect
              x="126"
              y="20"
              width="18"
              height="10"
              rx="2"
              fill="#FF5722"
              onClick={() => (customizerState.activePart = "tongue")}
              style={{ cursor: "pointer" }}
            />
            <text x="128" y="27" fontSize="4.5" fontWeight="bold" fill="#FFFFFF">AF1</text>

            {/* 4. UPPER QUARTER & HEEL COUNTER (Continuous solid body) */}
            <path
              d="M34,101 Q32,84 33,66 Q35,50 46,40 Q56,31 72,31 L86,32 Q100,33 110,42 L132,52 Q152,56 174,60 L206,66 Q216,68 226,76 Q238,86 244,96 L248,101 L34,101 Z"
              fill={snap.parts.upper?.color || "#1E293B"}
              onClick={() => (customizerState.activePart = "upper")}
              style={{ cursor: "pointer" }}
            />

            {/* 5. TOE BOX / VAMP (Perforated front) */}
            <path
              d="M206,66 Q222,66 238,74 Q252,82 262,92 L266,101 L206,101 Z"
              fill={snap.parts.toebox?.color || "#FAFAFA"}
              onClick={() => (customizerState.activePart = "toebox")}
              style={{ cursor: "pointer" }}
            />
            {/* Perforations */}
            {[
              [218, 74], [226, 76], [234, 80],
              [220, 82], [228, 84], [236, 88], [244, 92],
              [222, 90], [230, 92], [238, 96],
            ].map(([dx, dy], i) => (
              <circle key={`dot-${i}`} cx={dx} cy={dy} r="1" fill="#334155" opacity="0.6" />
            ))}

            {/* 6. MUDGUARD (Front toe cap band) */}
            <path
              d="M206,101 L206,88 Q226,88 244,94 Q258,98 268,101 Z"
              fill={snap.parts.upper?.color || "#1E293B"}
              opacity="0.95"
              onClick={() => (customizerState.activePart = "upper")}
              style={{ cursor: "pointer" }}
            />

            {/* 7. EYESTAY & LACES */}
            <path
              d="M108,42 L148,52 L204,68 L202,74 L144,58 L106,46 Z"
              fill={snap.parts.upper?.color || "#1E293B"}
              opacity="0.85"
            />
            {/* Eyelets */}
            {[
              [118, 46], [134, 50], [152, 55], [170, 60], [188, 65]
            ].map(([ex, ey], i) => (
              <circle key={`ey-${i}`} cx={ex} cy={ey} r="2" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.5" />
            ))}

            {/* Laces */}
            {[
              [120, 46, 134, 51],
              [136, 50, 152, 56],
              [154, 55, 170, 61],
              [172, 60, 188, 66],
              [190, 65, 204, 69]
            ].map(([x1, y1, x2, y2], i) => (
              <line
                key={`lace-${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={snap.parts.laces?.color || "#FF5722"}
                strokeWidth="3.5"
                strokeLinecap="round"
                onClick={() => (customizerState.activePart = "laces")}
                style={{ cursor: "pointer" }}
              />
            ))}

            {/* Dubrae */}
            <rect
              x="196"
              y="66"
              width="10"
              height="5"
              rx="1"
              fill="#CBD5E1"
              stroke="#64748B"
              strokeWidth="0.5"
              onClick={() => (customizerState.activePart = "laces")}
              style={{ cursor: "pointer" }}
            />

            {/* 8. PADDED ANKLE COLLAR LINING */}
            <path
              d="M48,40 Q58,30 74,30 Q88,30 98,37 Q84,44 72,44 Q58,44 48,40 Z"
              fill="#0F172A"
              opacity="0.9"
            />

            {/* 9. HEEL TAB */}
            <path
              d="M34,54 Q33,44 40,37 Q48,32 56,32 L54,52 Q44,53 34,54 Z"
              fill={snap.parts.swoosh?.color || "#FF5722"}
              onClick={() => (customizerState.activePart = "upper")}
              style={{ cursor: "pointer" }}
            />

            {/* 10. ICONIC NIKE SWOOSH */}
            <path
              d="M60,80 Q82,72 112,69 Q156,65 196,71 Q208,74 216,79 Q202,75 182,73 Q144,70 108,77 Q84,83 70,94 Q64,86 60,80 Z"
              fill={snap.parts.swoosh?.color || "#FF5722"}
              onClick={() => (customizerState.activePart = "swoosh")}
              style={{ cursor: "pointer" }}
            />
          </g>
        </svg>
      </div>

      {/* Part Selection Tabs */}
      <div className={styles.partsTabs}>
        {Object.keys(snap.parts).map((partKey) => (
          <button
            key={partKey}
            className={`${styles.partTab} ${
              activePartKey === partKey ? styles.activeTab : ""
            }`}
            onClick={() => (customizerState.activePart = partKey)}
          >
            <span
              className={styles.tabSwatch}
              style={{ background: snap.parts[partKey]?.color }}
            />
            <span className={styles.tabLabel}>
              {partLabels[partKey] || partKey}
            </span>
            {activePartKey === partKey && <ChevronRight size={12} className={styles.tabArrow} />}
          </button>
        ))}
      </div>

      {/* Main Options Panel */}
      <div className={styles.optionsBody}>
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <h3>
            Edit <span>{partLabels[activePartKey] || activePartKey}</span>
          </h3>
          <span className={styles.currentMaterial}>
            Material: {snap.parts[activePartKey]?.material || "leather"}
          </span>
        </div>

        {/* Color Palette */}
        <div className={styles.optionGroup}>
          <label className={styles.groupLabel}>Color Palette</label>
          <div className={styles.swatchGrid}>
            {presetColors.map((color) => {
              const isSelected =
                snap.parts[activePartKey]?.color.toLowerCase() ===
                color.value.toLowerCase();
              return (
                <button
                  key={color.name}
                  className={`${styles.swatchBtn} ${
                    isSelected ? styles.selectedSwatch : ""
                  }`}
                  style={{ background: color.value }}
                  onClick={() => setPartColor(color.value)}
                  title={color.name}
                >
                  {isSelected && (
                    <Check
                      size={14}
                      color={
                        color.value === "#FFFFFF" ||
                        color.value === "#FAFAFA" ||
                        color.value === "#F3E9D2" ||
                        color.value === "#D9F99D"
                          ? "#000"
                          : "#fff"
                      }
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Custom Color Picker */}
          <div className={styles.customColorInput}>
            <label htmlFor="hexPicker">Custom Color:</label>
            <div className={styles.hexBox}>
              <input
                id="hexPicker"
                type="color"
                value={snap.parts[activePartKey]?.color || "#FFFFFF"}
                onChange={(e) => setPartColor(e.target.value)}
                className={styles.colorInput}
              />
              <span className={styles.hexCode}>
                {snap.parts[activePartKey]?.color.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* Material Selection */}
        <div className={styles.optionGroup}>
          <label className={styles.groupLabel}>Material & Texture</label>
          <div className={styles.materialGrid}>
            {materialOptions.map((mat) => {
              const isSelected =
                snap.parts[activePartKey]?.material === mat.value;
              return (
                <button
                  key={mat.value}
                  className={`${styles.materialBtn} ${
                    isSelected ? styles.selectedMaterial : ""
                  }`}
                  onClick={() => setPartMaterial(mat.value)}
                >
                  <span>{mat.name}</span>
                  {isSelected && <Sparkles size={13} className={styles.matIcon} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Personal Text */}
        <div className={styles.optionGroup}>
          <label className={styles.groupLabel}>
            <Type size={13} /> Personal Text (Back Heel)
          </label>
          <input
            type="text"
            maxLength={6}
            placeholder="e.g. SNEAK"
            value={snap.text.content}
            onChange={(e) => (customizerState.text.content = e.target.value)}
            className={styles.textInput}
          />
          <span className={styles.inputHint}>Max 6 characters. 3D Engraved on back heel tab.</span>
        </div>
      </div>
    </div>
  );
}
