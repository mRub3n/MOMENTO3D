export type EditableNodeType = "color" | "text" | "toggle" | "slider" | "select";

export interface EditableNode {
  name: string;
  label: string;
  type: EditableNodeType;
  defaultValue: string | boolean | number;
  options?: string[];
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
}

export type ProductStatus = "Draft" | "Active" | "Out of Material";

export interface Product {
  id: string;
  name: string;
  category: "ornate-letters" | "auto-custom" | "home-decor";
  categoryLabel: string;
  basePrice: number;
  image: string;
  modelUrl?: string;
  description: string;
  editableNodes: EditableNode[];
  printTime?: number; // in hours
  status?: ProductStatus;
  parametricLimits?: {
    minHeight: number;
    maxHeight: number;
  };
}

export interface Material {
  id: string;
  name: string;
  priceMultiplier: number;
  color: string;
}

export const materials: Material[] = [
  { id: "matte", name: "Matte Linen", priceMultiplier: 1.0, color: "#C8B8A6" },
  { id: "silk", name: "Silk Terracotta", priceMultiplier: 1.3, color: "#C4754B" },
  { id: "neon", name: "Linen Apricot", priceMultiplier: 1.6, color: "#FFB997" },
];

export const colorOptions = [
  "#FFB997", "#C4754B", "#8B6F5A", "#A3B18A", "#DAD7CD",
  "#D4A373", "#E9C46A", "#F4A261", "#264653", "#FEFCF5",
];

export const products: Product[] = [
  {
    id: "capac-volkswagen",
    name: "Capac Volkswagen",
    category: "auto-custom",
    categoryLabel: "Auto Custom",
    basePrice: 35,
    image: "/placeholder.svg",
    modelUrl: "/models/capac-volkswagen.glb",
    description: "Custom 3D-printed Volkswagen hub cap with premium finish options.",
    printTime: 3.5,
    status: "Active",
    parametricLimits: { minHeight: 5, maxHeight: 20 },
    editableNodes: [
      { name: "body_color", label: "Body Color", type: "color", defaultValue: "#C8B8A6", options: colorOptions.map(String) },
      { name: "scale", label: "Scale", type: "slider", defaultValue: 100, min: 50, max: 150, step: 5, unit: "%" },
      { name: "material", label: "Material", type: "select", defaultValue: "matte", options: ["Matte Linen", "Silk Terracotta", "Linen Apricot"] },
      { name: "label_text", label: "Custom Text", type: "text", defaultValue: "" },
      { name: "glossy", label: "Glossy Finish", type: "toggle", defaultValue: false },
    ],
  },
  {
    id: "brelog-customizabil",
    name: "Breloc Customizabil",
    category: "home-decor",
    categoryLabel: "Home Decor",
    basePrice: 15,
    image: "/placeholder.svg",
    modelUrl: "/models/brelog_customizabil_001.glb",
    description: "Breloc personalizat cu text 3D gravat — perfect pentru cadou sau uz personal.",
    printTime: 1.5,
    status: "Active",
    parametricLimits: { minHeight: 5, maxHeight: 20 },
    editableNodes: [
      { name: "scale_x", label: "Scale X", type: "slider", defaultValue: 1, min: 0.5, max: 2, step: 0.05, unit: "×" },
      { name: "scale_y", label: "Scale Y", type: "slider", defaultValue: 1, min: 0.5, max: 2, step: 0.05, unit: "×" },
      { name: "scale_z", label: "Scale Z", type: "slider", defaultValue: 1, min: 0.5, max: 2, step: 0.05, unit: "×" },
      { name: "custom_text", label: "Custom Text", type: "text", defaultValue: "MOMENTO" },
      { name: "text_size", label: "Text Size", type: "slider", defaultValue: 4, min: 1, max: 10, step: 0.5, unit: "mm" },
      { name: "text_depth", label: "Text Depth", type: "slider", defaultValue: 1.5, min: 0.5, max: 5, step: 0.25, unit: "mm" },
      { name: "body_color", label: "Body Color", type: "color", defaultValue: "#C8B8A6", options: colorOptions.map(String) },
      { name: "text_color", label: "Text Color", type: "color", defaultValue: "#264653", options: colorOptions.map(String) },
    ],
  },
  {
    id: "letter-a",
    name: "Letter A — Monumental",
    category: "ornate-letters",
    categoryLabel: "Ornate Letters",
    basePrice: 29,
    image: "/placeholder.svg",
    description: "A bold, ornate letter A for shelf or wall display.",
    printTime: 4.5,
    status: "Active",
    parametricLimits: { minHeight: 10, maxHeight: 50 },
    editableNodes: [
      { name: "body_color", label: "Body Color", type: "color", defaultValue: "#D4A373", options: colorOptions.map(String) },
      { name: "label_text", label: "Custom Engraving", type: "text", defaultValue: "MOMENTO" },
      { name: "glow", label: "Warm Glow", type: "toggle", defaultValue: true },
    ],
  },
  {
    id: "letter-b",
    name: "Letter B — Classic",
    category: "ornate-letters",
    categoryLabel: "Ornate Letters",
    basePrice: 29,
    image: "/placeholder.svg",
    description: "Elegant letter B with detailed ornamental surface.",
    printTime: 5.2,
    status: "Active",
    parametricLimits: { minHeight: 10, maxHeight: 50 },
    editableNodes: [
      { name: "body_color", label: "Body Color", type: "color", defaultValue: "#C4754B" },
      { name: "label_text", label: "Custom Engraving", type: "text", defaultValue: "MOMENTO" },
      { name: "glow", label: "Warm Glow", type: "toggle", defaultValue: false },
    ],
  },
  {
    id: "car-emblem",
    name: "Car Emblem — Custom Logo",
    category: "auto-custom",
    categoryLabel: "Auto Custom",
    basePrice: 45,
    image: "/placeholder.svg",
    description: "Custom 3D car emblem for dashboards or keychains.",
    printTime: 2.1,
    status: "Draft",
    parametricLimits: { minHeight: 5, maxHeight: 15 },
    editableNodes: [
      { name: "body_color", label: "Main Color", type: "color", defaultValue: "#8B6F5A" },
      { name: "label_text", label: "Text Engraving", type: "text", defaultValue: "TURBO" },
    ],
  },
  {
    id: "gear-knob",
    name: "Gear Shift Knob",
    category: "auto-custom",
    categoryLabel: "Auto Custom",
    basePrice: 55,
    image: "/placeholder.svg",
    description: "Ergonomic 3D-printed gear shift knob with custom grip.",
    printTime: 3.8,
    status: "Out of Material",
    parametricLimits: { minHeight: 8, maxHeight: 12 },
    editableNodes: [
      { name: "body_color", label: "Knob Color", type: "color", defaultValue: "#A3B18A" },
      { name: "glow", label: "Warm Ring", type: "toggle", defaultValue: true },
    ],
  },
  {
    id: "geometric-vase",
    name: "Geometric Vase",
    category: "home-decor",
    categoryLabel: "Home Decor",
    basePrice: 39,
    image: "/placeholder.svg",
    description: "Low-poly geometric vase, perfect centerpiece.",
    printTime: 8.4,
    status: "Active",
    parametricLimits: { minHeight: 15, maxHeight: 60 },
    editableNodes: [
      { name: "body_color", label: "Vase Color", type: "color", defaultValue: "#DAD7CD" },
      { name: "label_text", label: "Inscription", type: "text", defaultValue: "" },
    ],
  },
  {
    id: "lamp-shade",
    name: "Parametric Lamp Shade",
    category: "home-decor",
    categoryLabel: "Home Decor",
    basePrice: 65,
    image: "/placeholder.svg",
    description: "Intricate parametric lamp shade with light diffusion patterns.",
    printTime: 12.5,
    status: "Active",
    parametricLimits: { minHeight: 20, maxHeight: 45 },
    editableNodes: [
      { name: "body_color", label: "Color", type: "color", defaultValue: "#E9C46A" },
      { name: "glow", label: "Inner Warmth", type: "toggle", defaultValue: true },
    ],
  },
];

export function calculatePrice(basePrice: number, sizeCm: number, materialId: string): number {
  const material = materials.find((m) => m.id === materialId) || materials[0];
  const sizeMultiplier = 0.5 + (sizeCm - 10) / 40 * 1.5;
  return Math.round(basePrice * sizeMultiplier * material.priceMultiplier);
}

