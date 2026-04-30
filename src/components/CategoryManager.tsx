import { useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Pencil,
  Trash2,
  ChevronRight,
  GripVertical,
  FolderPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  useCategories,
  iconRegistry,
  iconOptions,
  type Category,
  type Subcategory,
} from "@/context/CategoriesContext";
import { products } from "@/data/products";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const gradientOptions = [
  { value: "from-accent/10 to-primary/5", label: "Warm Accent" },
  { value: "from-primary/15 to-accent/5", label: "Primary Blend" },
  { value: "from-accent/8 to-primary/10", label: "Soft Accent" },
  { value: "from-primary/10 to-accent/15", label: "Deep Accent" },
  { value: "from-accent/5 to-primary/15", label: "Light Primary" },
];

// ─── Category Dialog ────────────────────────────────────────────────
function CategoryDialog({
  open,
  onOpenChange,
  category,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category?: Category;
  onSave: (data: Omit<Category, "id" | "subcategories">) => void;
}) {
  const [label, setLabel] = useState(category?.label || "");
  const [description, setDescription] = useState(category?.description || "");
  const [icon, setIcon] = useState(category?.icon || "Box");
  const [color, setColor] = useState(category?.color || gradientOptions[0].value);

  const isEditing = !!category;

  const handleSubmit = () => {
    if (!label.trim()) return;
    onSave({ label: label.trim(), description: description.trim(), icon, color });
    onOpenChange(false);
    // Reset
    if (!isEditing) {
      setLabel("");
      setDescription("");
      setIcon("Box");
      setColor(gradientOptions[0].value);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Category" : "New Category"}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update the category details below."
              : "Add a new product category to your store."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="cat-label">Name</Label>
            <Input
              id="cat-label"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g. Ornate Letters"
              className="bg-muted/30 border-border/50 rounded-xl focus-visible:ring-accent"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cat-desc">Description</Label>
            <Textarea
              id="cat-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description for the category…"
              className="bg-muted/30 border-border/50 rounded-xl focus-visible:ring-accent resize-none"
              rows={2}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Icon</Label>
              <Select value={icon} onValueChange={setIcon}>
                <SelectTrigger aria-label="Select icon">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {iconOptions.map((name) => {
                    const Ico = iconRegistry[name];
                    return (
                      <SelectItem key={name} value={name}>
                        <span className="flex items-center gap-2">
                          <Ico className="h-4 w-4" />
                          {name}
                        </span>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Color Theme</Label>
              <Select value={color} onValueChange={setColor}>
                <SelectTrigger aria-label="Select color theme">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {gradientOptions.map((g) => (
                    <SelectItem key={g.value} value={g.value}>
                      <span className="flex items-center gap-2">
                        <span
                          className={`w-4 h-4 rounded-md bg-gradient-to-br ${g.value} border border-border/30`}
                        />
                        {g.label}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            className="rounded-xl border-border/50"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            className="rounded-xl bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={handleSubmit}
            disabled={!label.trim()}
          >
            {isEditing ? "Save Changes" : "Add Category"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Subcategory Dialog ─────────────────────────────────────────────
function SubcategoryDialog({
  open,
  onOpenChange,
  subcategory,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subcategory?: Subcategory;
  onSave: (data: Omit<Subcategory, "id">) => void;
}) {
  const [label, setLabel] = useState(subcategory?.label || "");
  const [description, setDescription] = useState(subcategory?.description || "");
  const isEditing = !!subcategory;

  const handleSubmit = () => {
    if (!label.trim()) return;
    onSave({ label: label.trim(), description: description.trim() });
    onOpenChange(false);
    if (!isEditing) {
      setLabel("");
      setDescription("");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Subcategory" : "New Subcategory"}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update the subcategory details."
              : "Add a new subcategory under this category."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="sub-label">Name</Label>
            <Input
              id="sub-label"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g. Floral Letters"
              className="bg-muted/30 border-border/50 rounded-xl focus-visible:ring-accent"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="sub-desc">Description</Label>
            <Input
              id="sub-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description…"
              className="bg-muted/30 border-border/50 rounded-xl focus-visible:ring-accent"
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            className="rounded-xl border-border/50"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            className="rounded-xl bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={handleSubmit}
            disabled={!label.trim()}
          >
            {isEditing ? "Save Changes" : "Add Subcategory"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Delete Confirmation ────────────────────────────────────────────
function DeleteDialog({
  open,
  onOpenChange,
  itemName,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  itemName: string;
  onConfirm: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete "{itemName}"?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. Products in this category will need to be reassigned.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant="outline"
            className="rounded-xl border-border/50"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            className="rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90"
            onClick={() => {
              onConfirm();
              onOpenChange(false);
            }}
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Component ─────────────────────────────────────────────────
export default function CategoryManager() {
  const {
    categories,
    addCategory,
    updateCategory,
    deleteCategory,
    addSubcategory,
    updateSubcategory,
    deleteSubcategory,
  } = useCategories();

  // Dialog state
  const [catDialogOpen, setCatDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | undefined>();
  const [subDialogOpen, setSubDialogOpen] = useState(false);
  const [editingSubcategory, setEditingSubcategory] = useState<Subcategory | undefined>();
  const [activeParentId, setActiveParentId] = useState<string>("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{
    type: "category" | "subcategory";
    name: string;
    catId: string;
    subId?: string;
  } | null>(null);

  // Count products per category
  const productCounts = categories.reduce(
    (acc, cat) => {
      acc[cat.id] = products.filter((p) => p.category === cat.id).length;
      return acc;
    },
    {} as Record<string, number>
  );

  const handleAddCategory = () => {
    setEditingCategory(undefined);
    setCatDialogOpen(true);
  };

  const handleEditCategory = (cat: Category) => {
    setEditingCategory(cat);
    setCatDialogOpen(true);
  };

  const handleDeleteCategory = (cat: Category) => {
    setDeleteTarget({ type: "category", name: cat.label, catId: cat.id });
    setDeleteDialogOpen(true);
  };

  const handleAddSubcategory = (parentId: string) => {
    setActiveParentId(parentId);
    setEditingSubcategory(undefined);
    setSubDialogOpen(true);
  };

  const handleEditSubcategory = (parentId: string, sub: Subcategory) => {
    setActiveParentId(parentId);
    setEditingSubcategory(sub);
    setSubDialogOpen(true);
  };

  const handleDeleteSubcategory = (parentId: string, sub: Subcategory) => {
    setDeleteTarget({ type: "subcategory", name: sub.label, catId: parentId, subId: sub.id });
    setDeleteDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeUp}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="font-display text-xl">Categories</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {categories.length} categories · {categories.reduce((a, c) => a + c.subcategories.length, 0)} subcategories
          </p>
        </div>
        <Button
          onClick={handleAddCategory}
          className="rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 shadow-md shadow-accent/20 gap-2 h-9 text-sm"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          New Category
        </Button>
      </motion.div>

      {/* Categories list */}
      <motion.div initial="hidden" animate="show" variants={fadeUp}>
        <Accordion type="multiple" defaultValue={categories.map((c) => c.id)} className="space-y-3">
          {categories.map((cat) => {
            const Icon = iconRegistry[cat.icon] || iconRegistry.Box;
            return (
              <AccordionItem
                key={cat.id}
                value={cat.id}
                className="glass rounded-2xl border border-border/50 overflow-hidden px-0"
              >
                <div className="flex items-center gap-2 pr-4">
                  <div className="pl-4 py-1 text-muted-foreground/30">
                    <GripVertical className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <AccordionTrigger className="flex-1 hover:no-underline py-4">
                    <div className="flex items-center gap-3 text-left">
                      <div className={`p-2 rounded-xl bg-gradient-to-br ${cat.color}`}>
                        <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{cat.label}</span>
                          <span className="text-[10px] text-muted-foreground/60 font-mono bg-muted/40 rounded-full px-2 py-0.5">
                            {productCounts[cat.id] || 0} products
                          </span>
                          <span className="text-[10px] text-muted-foreground/60 font-mono bg-muted/40 rounded-full px-2 py-0.5">
                            {cat.subcategories.length} subs
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-md">
                          {cat.description}
                        </p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditCategory(cat);
                      }}
                      className="p-2 rounded-lg hover:bg-muted/50 transition-colors text-muted-foreground hover:text-foreground"
                      aria-label={`Edit ${cat.label}`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteCategory(cat);
                      }}
                      className="p-2 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
                      aria-label={`Delete ${cat.label}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <AccordionContent className="px-6 pb-4">
                  {/* Subcategories list */}
                  <div className="space-y-2 mb-3">
                    {cat.subcategories.length === 0 ? (
                      <p className="text-xs text-muted-foreground/50 py-2 text-center italic">
                        No subcategories yet
                      </p>
                    ) : (
                      cat.subcategories.map((sub) => (
                        <div
                          key={sub.id}
                          className="flex items-center gap-3 py-2.5 px-3 rounded-xl hover:bg-muted/30 transition-colors group"
                        >
                          <ChevronRight className="h-3 w-3 text-muted-foreground/40 shrink-0" aria-hidden="true" />
                          <div className="flex-1 min-w-0">
                            <span className="text-sm font-medium">{sub.label}</span>
                            {sub.description && (
                              <span className="text-xs text-muted-foreground ml-2">
                                — {sub.description}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => handleEditSubcategory(cat.id, sub)}
                              className="p-1.5 rounded-lg hover:bg-muted/50 transition-colors text-muted-foreground hover:text-foreground"
                              aria-label={`Edit ${sub.label}`}
                            >
                              <Pencil className="h-3 w-3" />
                            </button>
                            <button
                              onClick={() => handleDeleteSubcategory(cat.id, sub)}
                              className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
                              aria-label={`Delete ${sub.label}`}
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Add subcategory button */}
                  <button
                    onClick={() => handleAddSubcategory(cat.id)}
                    className="flex items-center gap-2 text-xs text-accent hover:text-accent/80 transition-colors py-2 px-3 rounded-xl hover:bg-accent/5 w-full"
                  >
                    <FolderPlus className="h-3.5 w-3.5" aria-hidden="true" />
                    Add Subcategory
                  </button>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </motion.div>

      {/* Empty state */}
      {categories.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass p-12 rounded-3xl border border-border/50 text-center space-y-4"
        >
          <div className="p-4 rounded-full bg-accent/10 w-fit mx-auto">
            <FolderPlus className="h-8 w-8 text-accent" />
          </div>
          <h3 className="font-display text-2xl">No categories yet</h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            Start by creating your first product category.
          </p>
          <Button
            onClick={handleAddCategory}
            className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Plus className="h-4 w-4 mr-2" /> Create Category
          </Button>
        </motion.div>
      )}

      {/* Dialogs */}
      <CategoryDialog
        open={catDialogOpen}
        onOpenChange={setCatDialogOpen}
        category={editingCategory}
        onSave={(data) => {
          if (editingCategory) {
            updateCategory(editingCategory.id, data);
          } else {
            addCategory({ ...data, subcategories: [] });
          }
        }}
      />

      <SubcategoryDialog
        open={subDialogOpen}
        onOpenChange={setSubDialogOpen}
        subcategory={editingSubcategory}
        onSave={(data) => {
          if (editingSubcategory && activeParentId) {
            updateSubcategory(activeParentId, editingSubcategory.id, data);
          } else if (activeParentId) {
            addSubcategory(activeParentId, data);
          }
        }}
      />

      <DeleteDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        itemName={deleteTarget?.name || ""}
        onConfirm={() => {
          if (!deleteTarget) return;
          if (deleteTarget.type === "category") {
            deleteCategory(deleteTarget.catId);
          } else if (deleteTarget.subId) {
            deleteSubcategory(deleteTarget.catId, deleteTarget.subId);
          }
        }}
      />
    </div>
  );
}
