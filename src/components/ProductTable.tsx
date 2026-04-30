import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Box, Upload, Clock, DollarSign, Settings2 } from "lucide-react";
import { Product, products as initialProducts, ProductStatus } from "@/data/products";

export default function ProductTable() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const getStatusColor = (status?: ProductStatus) => {
    switch (status) {
      case "Active":
        return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
      case "Draft":
        return "bg-amber-500/10 text-amber-600 border-amber-500/20";
      case "Out of Material":
        return "bg-rose-500/10 text-rose-600 border-rose-500/20";
      default:
        return "bg-slate-500/10 text-slate-600 border-slate-500/20";
    }
  };

  return (
    <div className="w-full">
      <div className="rounded-2xl border border-border/50 overflow-hidden glass">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent border-border/50">
              <TableHead className="w-[100px]">Preview</TableHead>
              <TableHead>Model Name</TableHead>
              <TableHead>Base Price</TableHead>
              <TableHead>Print Time</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow 
                key={product.id} 
                className="group cursor-pointer hover:bg-muted/20 border-border/50 transition-colors focus-visible:outline-none focus-visible:bg-muted/20"
                onClick={() => setSelectedProduct(product)}
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedProduct(product); } }}
                aria-label={`Select ${product.name}`}
              >
                <TableCell>
                  <div className="w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center border border-border/30 group-hover:border-accent/30 transition-colors">
                    <Box className="h-6 w-6 text-muted-foreground/40 group-hover:text-accent/50 transition-colors" aria-hidden="true" />
                  </div>
                </TableCell>
                <TableCell className="font-medium">
                  <div>
                    <div className="text-sm">{product.name}</div>
                    <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-mono mt-0.5">
                      {product.categoryLabel}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 font-mono text-sm text-accent">
                    <DollarSign className="h-3 w-3" aria-hidden="true" />
                    {product.basePrice}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5 font-mono text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {product.printTime}h
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={`font-normal text-[10px] uppercase tracking-wider px-2 py-0 ${getStatusColor(product.status)}`}>
                    {product.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-accent/10 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent" aria-label={`Settings for ${product.name}`}>
                    <Settings2 className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Sheet open={!!selectedProduct} onOpenChange={(open) => !open && setSelectedProduct(null)}>
        <SheetContent className="sm:max-w-md glass-strong border-l border-border/50 p-0 flex flex-col">
          {selectedProduct && (
            <>
              <SheetHeader className="p-6 border-b border-border/50">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-xl bg-accent/10">
                    <Settings2 className="h-5 w-5 text-accent" aria-hidden="true" />
                  </div>
                  <div>
                    <SheetTitle className="font-display text-xl">Edit Model</SheetTitle>
                    <SheetDescription className="text-xs">
                      Configure technical specs and assets for {selectedProduct.name}
                    </SheetDescription>
                  </div>
                </div>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {/* Asset Upload */}
                <div className="space-y-3">
                  <Label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-mono">3D Asset File</Label>
                  <div className="border-2 border-dashed border-border/50 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 hover:border-accent/40 hover:bg-accent/5 transition-all cursor-pointer group focus-within:ring-2 focus-within:ring-accent" tabIndex={0}>
                    <div className="p-3 rounded-full bg-muted/50 group-hover:bg-accent/10 transition-colors">
                      <Upload className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" aria-hidden="true" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">Drop STL or OBJ file</p>
                      <p className="text-xs text-muted-foreground mt-1">Max file size: 50MB</p>
                    </div>
                  </div>
                </div>

                {/* Parametric Limits */}
                <div className="space-y-4">
                  <Label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-mono">Parametric Constraints</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="min-height" className="text-xs text-muted-foreground">Min Height (cm)</Label>
                      <Input 
                        id="min-height" 
                        type="number" 
                        defaultValue={selectedProduct.parametricLimits?.minHeight} 
                        className="bg-muted/30 border-border/50 font-mono text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="max-height" className="text-xs text-muted-foreground">Max Height (cm)</Label>
                      <Input 
                        id="max-height" 
                        type="number" 
                        defaultValue={selectedProduct.parametricLimits?.maxHeight} 
                        className="bg-muted/30 border-border/50 font-mono text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-3">
                  <Label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-mono">Product Description</Label>
                  <Textarea 
                    defaultValue={selectedProduct.description}
                    className="min-h-[120px] bg-muted/30 border-border/50 resize-none rounded-xl text-sm leading-relaxed"
                    placeholder="Describe the model's features..."
                  />
                </div>

                {/* Technical Specs (Geist Mono) */}
                <div className="p-4 rounded-xl bg-muted/20 border border-border/30 space-y-3">
                  <Label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-mono">Technical Specs</Label>
                  <div className="grid grid-cols-2 gap-y-2 font-mono text-[11px]">
                    <span className="text-muted-foreground">Base Price:</span>
                    <span className="text-right text-accent">${selectedProduct.basePrice}</span>
                    <span className="text-muted-foreground">Est. Print Time:</span>
                    <span className="text-right">{selectedProduct.printTime}h</span>
                    <span className="text-muted-foreground">Category:</span>
                    <span className="text-right">{selectedProduct.categoryLabel}</span>
                  </div>
                </div>
              </div>

              <SheetFooter className="p-6 border-t border-border/50 bg-muted/10">
                <div className="flex gap-3 w-full">
                  <Button variant="outline" className="flex-1 rounded-full border-border/50" onClick={() => setSelectedProduct(null)}>
                    Cancel
                  </Button>
                  <Button className="flex-1 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20">
                    Save Changes
                  </Button>
                </div>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
