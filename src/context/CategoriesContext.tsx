import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { Box, Car, Home, Layers } from "lucide-react";

// ─── Types ──────────────────────────────────────────────────────────
export interface Subcategory {
  id: string;
  label: string;
  description: string;
}

export interface Category {
  id: string;
  label: string;
  icon: string; // lucide icon name
  description: string;
  color: string; // tailwind gradient classes
  subcategories: Subcategory[];
}

// ─── Icon registry ──────────────────────────────────────────────────
export const iconRegistry: Record<string, React.ComponentType<{ className?: string }>> = {
  Box,
  Car,
  Home,
  Layers,
};

export const iconOptions = Object.keys(iconRegistry);

// ─── Default Data ───────────────────────────────────────────────────
const defaultCategories: Category[] = [
  {
    id: "ornate-letters",
    label: "Ornate Letters",
    icon: "Box",
    description: "Bold typographic sculptures for shelf & wall.",
    color: "from-accent/10 to-primary/5",
    subcategories: [
      { id: "monumental", label: "Monumental", description: "Large statement letters" },
      { id: "classic", label: "Classic", description: "Timeless ornamental designs" },
      { id: "floral", label: "Floral", description: "Nature-inspired letter art" },
    ],
  },
  {
    id: "auto-custom",
    label: "Auto Custom",
    icon: "Car",
    description: "Emblems, knobs & accessories for your ride.",
    color: "from-primary/15 to-accent/5",
    subcategories: [
      { id: "emblems", label: "Emblems", description: "Custom car badges & logos" },
      { id: "interior", label: "Interior", description: "Gear knobs, vent clips & more" },
      { id: "hub-caps", label: "Hub Caps", description: "Custom wheel center caps" },
    ],
  },
  {
    id: "home-decor",
    label: "Home Decor",
    icon: "Home",
    description: "Vases, lamps & statement pieces.",
    color: "from-accent/8 to-primary/10",
    subcategories: [
      { id: "vases", label: "Vases", description: "Geometric & organic vases" },
      { id: "lighting", label: "Lighting", description: "Lamp shades & light fixtures" },
      { id: "wall-art", label: "Wall Art", description: "3D wall panels & decorations" },
    ],
  },
];

// ─── Context ────────────────────────────────────────────────────────
interface CategoriesContextType {
  categories: Category[];
  addCategory: (category: Omit<Category, "id">) => void;
  updateCategory: (id: string, updates: Partial<Omit<Category, "id">>) => void;
  deleteCategory: (id: string) => void;
  addSubcategory: (categoryId: string, subcategory: Omit<Subcategory, "id">) => void;
  updateSubcategory: (categoryId: string, subId: string, updates: Partial<Omit<Subcategory, "id">>) => void;
  deleteSubcategory: (categoryId: string, subId: string) => void;
  getCategoryById: (id: string) => Category | undefined;
}

const CategoriesContext = createContext<CategoriesContextType | null>(null);

function generateId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function CategoriesProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<Category[]>(defaultCategories);

  const addCategory = useCallback((category: Omit<Category, "id">) => {
    setCategories((prev) => [
      ...prev,
      { ...category, id: generateId("cat") },
    ]);
  }, []);

  const updateCategory = useCallback((id: string, updates: Partial<Omit<Category, "id">>) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  }, []);

  const deleteCategory = useCallback((id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const addSubcategory = useCallback((categoryId: string, subcategory: Omit<Subcategory, "id">) => {
    setCategories((prev) =>
      prev.map((c) =>
        c.id === categoryId
          ? { ...c, subcategories: [...c.subcategories, { ...subcategory, id: generateId("sub") }] }
          : c
      )
    );
  }, []);

  const updateSubcategory = useCallback(
    (categoryId: string, subId: string, updates: Partial<Omit<Subcategory, "id">>) => {
      setCategories((prev) =>
        prev.map((c) =>
          c.id === categoryId
            ? {
                ...c,
                subcategories: c.subcategories.map((s) =>
                  s.id === subId ? { ...s, ...updates } : s
                ),
              }
            : c
        )
      );
    },
    []
  );

  const deleteSubcategory = useCallback((categoryId: string, subId: string) => {
    setCategories((prev) =>
      prev.map((c) =>
        c.id === categoryId
          ? { ...c, subcategories: c.subcategories.filter((s) => s.id !== subId) }
          : c
      )
    );
  }, []);

  const getCategoryById = useCallback(
    (id: string) => categories.find((c) => c.id === id),
    [categories]
  );

  return (
    <CategoriesContext.Provider
      value={{
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        addSubcategory,
        updateSubcategory,
        deleteSubcategory,
        getCategoryById,
      }}
    >
      {children}
    </CategoriesContext.Provider>
  );
}

export function useCategories() {
  const ctx = useContext(CategoriesContext);
  if (!ctx) throw new Error("useCategories must be used within CategoriesProvider");
  return ctx;
}
