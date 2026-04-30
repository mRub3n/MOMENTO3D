import { motion } from "framer-motion";
import {
  ShoppingCart,
  Package,
  Palette,
  Type,
  SlidersHorizontal,
  RotateCcw,
  Ruler,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import type { Product } from "@/data/products";

interface BrelogPanelProps {
  product: Product;
  values: Record<string, string | boolean | number>;
  onValueChange: (name: string, value: string | boolean | number) => void;
}

export default function BrelogPanel({ product, values, onValueChange }: BrelogPanelProps) {
  const scaleX = (values.scale_x as number) ?? 1;
  const scaleY = (values.scale_y as number) ?? 1;
  const scaleZ = (values.scale_z as number) ?? 1;
  const customText = (values.custom_text as string) ?? "";
  const textSize = (values.text_size as number) ?? 4;
  const textDepth = (values.text_depth as number) ?? 1.5;
  const bodyColor = (values.body_color as string) ?? "#C8B8A6";
  const textColor = (values.text_color as string) ?? "#264653";

  const colorOptions = product.editableNodes.find((n) => n.name === "body_color")?.options || [];
  const textColorOptions = product.editableNodes.find((n) => n.name === "text_color")?.options || [];

  const resetScale = () => {
    onValueChange("scale_x", 1);
    onValueChange("scale_y", 1);
    onValueChange("scale_z", 1);
  };

  return (
    <motion.aside
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-full lg:w-[400px] lg:min-w-[400px] flex flex-col h-full"
    >
      <div className="glass-strong rounded-3xl p-6 flex flex-col gap-0 h-full overflow-hidden">
        {/* Header */}
        <div className="pb-5 border-b border-border/40">
          <div className="flex items-start gap-3 mb-3">
            <div className="p-2.5 rounded-2xl bg-accent/10 shrink-0">
              <Package className="h-5 w-5 text-accent" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mb-0.5">
                {product.categoryLabel}
              </p>
              <h1 className="font-display text-xl leading-tight truncate">
                {product.name}
              </h1>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Parameters */}
        <div className="flex-1 overflow-y-auto min-h-0 py-4 -mx-1 px-1 space-y-6 scrollbar-thin">
          {/* ─── Object Scale ─── */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="flex items-center gap-2.5 text-sm font-medium">
                <span className="text-accent"><SlidersHorizontal className="h-4 w-4" /></span>
                Object Scale
              </h3>
              <button
                onClick={resetScale}
                className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-accent transition-colors font-mono uppercase tracking-wider"
                aria-label="Reset scale to 1.0"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
            </div>
            <div className="space-y-4">
              {[
                { key: "scale_x", label: "X", value: scaleX, color: "bg-red-400/80" },
                { key: "scale_y", label: "Y", value: scaleY, color: "bg-green-400/80" },
                { key: "scale_z", label: "Z", value: scaleZ, color: "bg-blue-400/80" },
              ].map((axis) => (
                <div key={axis.key}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${axis.color}`} />
                      <Label className="text-xs text-muted-foreground">Scale {axis.label}</Label>
                    </div>
                    <span className="text-sm font-mono text-foreground tabular-nums">
                      {axis.value.toFixed(2)}×
                    </span>
                  </div>
                  <Slider
                    value={[axis.value]}
                    onValueChange={(v) => onValueChange(axis.key, v[0])}
                    min={0.5}
                    max={2}
                    step={0.05}
                    aria-label={`Scale ${axis.label}`}
                  />
                </div>
              ))}
            </div>
          </section>

          <div className="border-t border-border/30" />

          {/* ─── Custom Text ─── */}
          <section>
            <h3 className="flex items-center gap-2.5 text-sm font-medium mb-4">
              <span className="text-accent"><Type className="h-4 w-4" /></span>
              Custom Text
            </h3>
            <div className="space-y-4">
              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">Text Content</Label>
                <Input
                  value={customText}
                  onChange={(e) => onValueChange("custom_text", e.target.value.slice(0, 20))}
                  placeholder="Enter your text…"
                  className="bg-muted/30 border-border/50 rounded-xl focus-visible:ring-accent"
                  maxLength={20}
                  aria-label="Custom text"
                />
                <p className="text-[10px] text-muted-foreground/50 mt-1 text-right font-mono">
                  {customText.length}/20
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Ruler className="h-3 w-3" /> Text Size
                    </span>
                  </Label>
                  <span className="text-sm font-mono text-foreground tabular-nums">
                    {textSize}mm
                  </span>
                </div>
                <Slider
                  value={[textSize]}
                  onValueChange={(v) => onValueChange("text_size", v[0])}
                  min={1}
                  max={10}
                  step={0.5}
                  aria-label="Text size"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label className="text-xs text-muted-foreground">Text Depth</Label>
                  <span className="text-sm font-mono text-foreground tabular-nums">
                    {textDepth}mm
                  </span>
                </div>
                <Slider
                  value={[textDepth]}
                  onValueChange={(v) => onValueChange("text_depth", v[0])}
                  min={0.5}
                  max={5}
                  step={0.25}
                  aria-label="Text depth"
                />
              </div>

              {/* Text color */}
              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">Text Color</Label>
                <div className="flex flex-wrap gap-2">
                  {textColorOptions.map((color) => (
                    <button
                      key={`text-${color}`}
                      onClick={() => onValueChange("text_color", color)}
                      className={`w-7 h-7 rounded-lg border-2 transition-all duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        textColor === color
                          ? "border-accent shadow-md shadow-accent/30 scale-110"
                          : "border-border/30 hover:border-border"
                      }`}
                      style={{ backgroundColor: color }}
                      aria-label={`Text color ${color}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="border-t border-border/30" />

          {/* ─── Appearance ─── */}
          <section>
            <h3 className="flex items-center gap-2.5 text-sm font-medium mb-4">
              <span className="text-accent"><Palette className="h-4 w-4" /></span>
              Appearance
            </h3>
            <div>
              <Label className="text-xs text-muted-foreground mb-2 block">Body Color</Label>
              <div className="flex flex-wrap gap-2">
                {colorOptions.map((color) => (
                  <button
                    key={`body-${color}`}
                    onClick={() => onValueChange("body_color", color)}
                    className={`w-7 h-7 rounded-lg border-2 transition-all duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      bodyColor === color
                        ? "border-accent shadow-md shadow-accent/30 scale-110"
                        : "border-border/30 hover:border-border"
                    }`}
                    style={{ backgroundColor: color }}
                    aria-label={`Body color ${color}`}
                  />
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Footer — Price & Add to Cart */}
        <div className="pt-5 border-t border-border/40 space-y-4">
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-muted-foreground">Estimated price</span>
            <span className="font-display text-2xl text-foreground">
              ${product.basePrice}
              <span className="text-sm text-muted-foreground font-sans ml-1">USD</span>
            </span>
          </div>
          <Button
            size="lg"
            className="w-full gap-2 text-base font-medium rounded-2xl bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20 h-12 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            Add to Cart
          </Button>
        </div>
      </div>
    </motion.aside>
  );
}
