import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Package, Palette, Type, SlidersHorizontal, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Product, EditableNode } from "@/data/products";

interface ConfiguratorPanelProps {
  product: Product;
}

// Group editable nodes by category for accordion sections
function groupNodes(nodes: EditableNode[]) {
  const groups: { key: string; label: string; icon: React.ReactNode; nodes: EditableNode[] }[] = [];

  const colorNodes = nodes.filter((n) => n.type === "color");
  const sliderNodes = nodes.filter((n) => n.type === "slider");
  const selectNodes = nodes.filter((n) => n.type === "select");
  const textNodes = nodes.filter((n) => n.type === "text");
  const toggleNodes = nodes.filter((n) => n.type === "toggle");

  if (sliderNodes.length > 0) {
    groups.push({
      key: "dimensions",
      label: "Dimensions",
      icon: <SlidersHorizontal className="h-4 w-4" />,
      nodes: sliderNodes,
    });
  }

  if (colorNodes.length > 0 || selectNodes.length > 0) {
    groups.push({
      key: "appearance",
      label: "Colors & Material",
      icon: <Palette className="h-4 w-4" />,
      nodes: [...colorNodes, ...selectNodes],
    });
  }

  if (textNodes.length > 0) {
    groups.push({
      key: "text",
      label: "Custom Text",
      icon: <Type className="h-4 w-4" />,
      nodes: textNodes,
    });
  }

  if (toggleNodes.length > 0) {
    groups.push({
      key: "options",
      label: "Options",
      icon: <Sparkles className="h-4 w-4" />,
      nodes: toggleNodes,
    });
  }

  return groups;
}

export default function ConfiguratorPanel({ product }: ConfiguratorPanelProps) {
  // Initialize state from product defaults
  const [values, setValues] = useState<Record<string, string | boolean | number>>(() => {
    const initial: Record<string, string | boolean | number> = {};
    product.editableNodes.forEach((node) => {
      initial[node.name] = node.defaultValue;
    });
    return initial;
  });

  const updateValue = useCallback((name: string, value: string | boolean | number) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  }, []);

  const groups = groupNodes(product.editableNodes);

  // Get all open accordion keys by default
  const defaultOpen = groups.map((g) => g.key);

  return (
    <motion.aside
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-full lg:w-[380px] lg:min-w-[380px] flex flex-col h-full"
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
        <div className="flex-1 overflow-y-auto min-h-0 py-1 -mx-1 px-1 scrollbar-thin">
          <Accordion type="multiple" defaultValue={defaultOpen} className="w-full">
            {groups.map((group) => (
              <AccordionItem key={group.key} value={group.key}>
                <AccordionTrigger className="hover:no-underline gap-2">
                  <span className="flex items-center gap-2.5 text-sm font-medium">
                    <span className="text-accent">{group.icon}</span>
                    {group.label}
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-5">
                    {group.nodes.map((node) => (
                      <NodeControl
                        key={node.name}
                        node={node}
                        value={values[node.name]}
                        onChange={(v) => updateValue(node.name, v)}
                      />
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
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

// Individual node control renderer
function NodeControl({
  node,
  value,
  onChange,
}: {
  node: EditableNode;
  value: string | boolean | number;
  onChange: (v: string | boolean | number) => void;
}) {
  switch (node.type) {
    case "color":
      return <ColorControl node={node} value={value as string} onChange={onChange} />;
    case "slider":
      return <SliderControl node={node} value={value as number} onChange={onChange} />;
    case "select":
      return <SelectControl node={node} value={value as string} onChange={onChange} />;
    case "text":
      return <TextControl node={node} value={value as string} onChange={onChange} />;
    case "toggle":
      return <ToggleControl node={node} value={value as boolean} onChange={onChange} />;
    default:
      return null;
  }
}

// Color swatch picker
function ColorControl({
  node,
  value,
  onChange,
}: {
  node: EditableNode;
  value: string;
  onChange: (v: string) => void;
}) {
  const colors = node.options || [];
  return (
    <div>
      <Label className="text-xs text-muted-foreground mb-2 block">{node.label}</Label>
      <div className="flex flex-wrap gap-2">
        {colors.map((color) => (
          <button
            key={color}
            onClick={() => onChange(color)}
            className={`w-8 h-8 rounded-xl border-2 transition-all duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              value === color
                ? "border-accent shadow-md shadow-accent/30 scale-110"
                : "border-border/30 hover:border-border"
            }`}
            style={{ backgroundColor: color }}
            aria-label={`Select color ${color}`}
            title={color}
          />
        ))}
      </div>
    </div>
  );
}

// Slider with value display
function SliderControl({
  node,
  value,
  onChange,
}: {
  node: EditableNode;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <Label className="text-xs text-muted-foreground">{node.label}</Label>
        <span className="text-sm font-mono text-foreground tabular-nums">
          {value}{node.unit || ""}
        </span>
      </div>
      <Slider
        value={[value]}
        onValueChange={(v) => onChange(v[0])}
        min={node.min ?? 0}
        max={node.max ?? 100}
        step={node.step ?? 1}
        aria-label={node.label}
      />
      <div className="flex justify-between mt-1.5">
        <span className="text-[10px] text-muted-foreground/60 font-mono">
          {node.min ?? 0}{node.unit || ""}
        </span>
        <span className="text-[10px] text-muted-foreground/60 font-mono">
          {node.max ?? 100}{node.unit || ""}
        </span>
      </div>
    </div>
  );
}

// Select dropdown
function SelectControl({
  node,
  value,
  onChange,
}: {
  node: EditableNode;
  value: string;
  onChange: (v: string) => void;
}) {
  const options = node.options || [];
  return (
    <div>
      <Label className="text-xs text-muted-foreground mb-2 block">{node.label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger aria-label={node.label}>
          <SelectValue placeholder={`Select ${node.label.toLowerCase()}`} />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt} value={opt.toLowerCase().replace(/\s+/g, "-")}>
              {opt}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

// Text input
function TextControl({
  node,
  value,
  onChange,
}: {
  node: EditableNode;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <Label className="text-xs text-muted-foreground mb-2 block">{node.label}</Label>
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`Enter ${node.label.toLowerCase()}…`}
        className="bg-muted/30 border-border/50 rounded-xl focus-visible:ring-accent"
        aria-label={node.label}
      />
    </div>
  );
}

// Toggle switch
function ToggleControl({
  node,
  value,
  onChange,
}: {
  node: EditableNode;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <Label className="text-sm text-foreground cursor-pointer" htmlFor={`toggle-${node.name}`}>
        {node.label}
      </Label>
      <Switch
        id={`toggle-${node.name}`}
        checked={value}
        onCheckedChange={onChange}
        aria-label={node.label}
      />
    </div>
  );
}
