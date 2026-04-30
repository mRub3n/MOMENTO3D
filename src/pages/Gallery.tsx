import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Box, Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { products } from "@/data/products";
import { useCategories, iconRegistry } from "@/context/CategoriesContext";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

export default function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";
  const activeSubcategory = searchParams.get("sub") || "all";
  const { categories } = useCategories();
  const [search, setSearch] = useState("");

  // Filter products
  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => p.status === "Active");
    if (activeCategory !== "all") {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeCategory, search]);

  const currentCategory = categories.find((c) => c.id === activeCategory);

  return (
    <div className="min-h-screen pt-16 bg-background">
      {/* Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/8 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-4xl md:text-5xl mb-3">
              {activeCategory === "all" ? "All Models" : currentCategory?.label || "Gallery"}
            </h1>
            <p className="text-muted-foreground max-w-xl text-lg">
              {activeCategory === "all"
                ? "Browse our complete collection of 3D-printed creations."
                : currentCategory?.description || ""}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-20">
        {/* Category filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="flex flex-wrap items-center gap-3 mb-8"
        >
          <button
            onClick={() => {
              setSearchParams({});
            }}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              activeCategory === "all"
                ? "bg-accent text-accent-foreground shadow-md shadow-accent/20"
                : "bg-muted/40 text-muted-foreground hover:bg-muted/60 hover:text-foreground"
            }`}
          >
            All
          </button>
          {categories.map((cat) => {
            const Icon = iconRegistry[cat.icon] || Box;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSearchParams({ category: cat.id });
                }}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  activeCategory === cat.id
                    ? "bg-accent text-accent-foreground shadow-md shadow-accent/20"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {cat.label}
              </button>
            );
          })}
        </motion.div>

        {/* Subcategories (if a category is selected and has subs) */}
        {currentCategory && currentCategory.subcategories.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.3 }}
            className="flex flex-wrap items-center gap-2 mb-8 pl-2"
          >
            <span className="text-xs text-muted-foreground/60 font-mono uppercase tracking-wider mr-1">
              Subcategories
            </span>
            <button
              onClick={() => setSearchParams({ category: activeCategory })}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                activeSubcategory === "all"
                  ? "bg-foreground/10 text-foreground"
                  : "bg-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              All
            </button>
            {currentCategory.subcategories.map((sub) => (
              <button
                key={sub.id}
                onClick={() =>
                  setSearchParams({ category: activeCategory, sub: sub.id })
                }
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                  activeSubcategory === sub.id
                    ? "bg-foreground/10 text-foreground"
                    : "bg-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {sub.label}
              </button>
            ))}
          </motion.div>
        )}

        {/* Search & filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-10"
        >
          <div className="relative w-full sm:w-96">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search models"
              placeholder="Search models…"
              className="pl-10 bg-muted/30 border-border/50 rounded-xl focus-visible:ring-accent"
            />
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>
              {filteredProducts.length} model{filteredProducts.length !== 1 ? "s" : ""}
            </span>
          </div>
        </motion.div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass p-16 rounded-3xl border border-border/50 text-center space-y-4"
          >
            <div className="p-4 rounded-full bg-accent/10 w-fit mx-auto">
              <Box className="h-8 w-8 text-accent" aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl">No models found</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              {search
                ? `No results for "${search}". Try a different search term.`
                : "No models available in this category yet. Check back soon!"}
            </p>
            {activeCategory !== "all" && (
              <Button
                variant="outline"
                className="rounded-full border-border/50"
                onClick={() => setSearchParams({})}
              >
                View All Categories
              </Button>
            )}
          </motion.div>
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredProducts.map((p) => (
              <motion.div key={p.id} variants={fadeUp}>
                <Link
                  to={`/configure/${p.id}`}
                  className="block group focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none rounded-3xl"
                  aria-label={`Configure ${p.name}`}
                >
                  <article className="glass rounded-3xl overflow-hidden hover:border-accent/30 transition-all duration-500">
                    <div className="aspect-[4/3] bg-gradient-to-br from-muted/40 to-muted/20 flex items-center justify-center relative overflow-hidden">
                      <Box
                        className="h-14 w-14 text-muted-foreground/15 group-hover:text-accent/25 transition-colors duration-500"
                        aria-hidden="true"
                      />
                      {/* Price reveal on hover */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/80 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                        <span className="text-sm font-medium text-accent">
                          Starting from ${p.basePrice}
                        </span>
                      </div>
                      {/* Status badge */}
                      {p.status && p.status !== "Active" && (
                        <Badge className="absolute top-3 right-3 bg-muted/80 text-muted-foreground text-[10px] rounded-full">
                          {p.status}
                        </Badge>
                      )}
                    </div>
                    <div className="p-5">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mb-1.5">
                        {p.categoryLabel}
                      </p>
                      <h3 className="font-display text-base mb-1">{p.name}</h3>
                      <p className="text-xs text-muted-foreground/70 line-clamp-2 mb-3">
                        {p.description}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-accent text-xs group-hover:gap-2.5 transition-all duration-500">
                        Customize <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
