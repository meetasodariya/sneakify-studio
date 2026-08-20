import { proxy } from "valtio";

export interface PartConfig {
  color: string;
  material: "leather" | "suede" | "mesh" | "patent" | "rubber" | "flat";
}

export interface CustomizerState {
  activePart: string;
  parts: Record<string, PartConfig>;
  text: {
    content: string;
    font: string;
    position: "heel" | "tongue" | "side";
  };
  viewAngle: "front" | "side" | "back" | "top" | "free";
  isAutoRotating: boolean;
}

export const customizerState = proxy<CustomizerState>({
  activePart: "upper",
  parts: {
    upper: { color: "#1E293B", material: "leather" },
    toebox: { color: "#FAFAFA", material: "leather" },
    swoosh: { color: "#FF5722", material: "leather" },
    midsole: { color: "#FAFAFA", material: "rubber" },
    laces: { color: "#FF5722", material: "flat" },
    tongue: { color: "#1E293B", material: "mesh" },
    outsole: { color: "#0F172A", material: "rubber" },
  },
  text: { content: "", font: "Inter", position: "heel" },
  viewAngle: "free",
  isAutoRotating: true,
});

export const presetColors = [
  { name: "Triple White", value: "#FAFAFA" },
  { name: "Obsidian Black", value: "#111827" },
  { name: "Electric Ember", value: "#FF5722" },
  { name: "Cyber Volt", value: "#D9F99D" },
  { name: "Vintage Sail", value: "#F3E9D2" },
  { name: "Royal Cobalt", value: "#1D4ED8" },
  { name: "Deep Crimson", value: "#991B1B" },
  { name: "Sage Mint", value: "#0D9488" },
  { name: "Liquid Gold", value: "#EAB308" },
  { name: "Space Purple", value: "#6B21A8" },
  { name: "Metallic Copper", value: "#B45309" },
  { name: "Gunmetal Slate", value: "#334155" },
  { name: "Rose Blush", value: "#FB7185" },
  { name: "Solar Yellow", value: "#FACC15" },
];

export const materialOptions = [
  { name: "Premium Leather", value: "leather" as const },
  { name: "Velvet Suede", value: "suede" as const },
  { name: "Breathable Mesh", value: "mesh" as const },
  { name: "Glossy Patent", value: "patent" as const },
];

export const partLabels: Record<string, string> = {
  upper: "Upper & Mudguard",
  toebox: "Toe Box",
  swoosh: "Swoosh / Logo",
  midsole: "Midsole",
  laces: "Laces & Eyelets",
  tongue: "Tongue",
  outsole: "Outsole",
};

