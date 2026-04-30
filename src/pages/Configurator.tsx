import { useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Box } from "lucide-react";
import { products } from "@/data/products";
import ModelViewer from "@/components/ModelViewer";
import ConfiguratorPanel from "@/components/ConfiguratorPanel";
import BrelogViewer from "@/components/BrelogViewer";
import BrelogPanel from "@/components/BrelogPanel";

export default function Configurator() {
  const { productId } = useParams<{ productId: string }>();
  const product = products.find((p) => p.id === productId);
  const isBrelog = product?.id === "brelog-customizabil";

  // Shared state for brelog configurator
  const [brelogValues, setBrelogValues] = useState<Record<string, string | boolean | number>>(() => {
    if (!product) return {};
    const initial: Record<string, string | boolean | number> = {};
    product.editableNodes.forEach((node) => {
      initial[node.name] = node.defaultValue;
    });
    return initial;
  });

  const handleBrelogValueChange = useCallback((name: string, value: string | boolean | number) => {
    setBrelogValues((prev) => ({ ...prev, [name]: value }));
  }, []);

  // Product not found
  if (!product) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <div className="p-4 rounded-full bg-accent/10 w-fit mx-auto">
            <Box className="h-8 w-8 text-accent" aria-hidden="true" />
          </div>
          <h1 className="font-display text-3xl">Model Not Found</h1>
          <p className="text-muted-foreground max-w-md">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors text-sm"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Gallery
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 bg-background">
      {/* Breadcrumb bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="border-b border-border/30 bg-card/20 backdrop-blur-sm"
      >
        <div className="max-w-[1600px] mx-auto px-6 h-12 flex items-center gap-3">
          <Link
            to="/gallery"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg px-2 py-1 -ml-2"
            aria-label="Back to gallery"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Gallery
          </Link>
          <span className="text-border text-sm">/</span>
          <span className="text-sm text-muted-foreground">{product.categoryLabel}</span>
          <span className="text-border text-sm">/</span>
          <span className="text-sm font-medium text-foreground truncate">{product.name}</span>
        </div>
      </motion.div>

      {/* Main configurator layout */}
      <div className="max-w-[1600px] mx-auto px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6 min-h-[calc(100vh-8rem)]">
          {/* Left — Parameter Panel */}
          {isBrelog ? (
            <BrelogPanel
              product={product}
              values={brelogValues}
              onValueChange={handleBrelogValueChange}
            />
          ) : (
            <ConfiguratorPanel product={product} />
          )}

          {/* Right — 3D Viewer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex-1 min-h-[500px] lg:min-h-0"
          >
            <div className="glass rounded-3xl h-full overflow-hidden relative">
              {/* Subtle gradient background for the 3D scene */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />

              {product.modelUrl ? (
                isBrelog ? (
                  <BrelogViewer
                    modelUrl={product.modelUrl}
                    productName={product.name}
                    scaleX={(brelogValues.scale_x as number) ?? 1}
                    scaleY={(brelogValues.scale_y as number) ?? 1}
                    scaleZ={(brelogValues.scale_z as number) ?? 1}
                    customText={(brelogValues.custom_text as string) ?? "MOMENTO"}
                    textSize={(brelogValues.text_size as number) ?? 4}
                    textDepth={(brelogValues.text_depth as number) ?? 1.5}
                    bodyColor={(brelogValues.body_color as string) ?? "#C8B8A6"}
                    textColor={(brelogValues.text_color as string) ?? "#264653"}
                  />
                ) : (
                  <ModelViewer modelUrl={product.modelUrl} />
                )
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                  <div className="p-6 rounded-full bg-muted/30">
                    <Box className="h-16 w-16 text-muted-foreground/30" aria-hidden="true" />
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground font-medium">No 3D model available</p>
                    <p className="text-sm text-muted-foreground/60 mt-1">
                      A 3D preview will appear here once a model is uploaded.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
