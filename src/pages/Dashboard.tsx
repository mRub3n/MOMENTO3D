import { motion } from "framer-motion";
import { LayoutDashboard, Box, Plus, Search, Filter, ShoppingBag, ListTree, Star, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProductTable from "@/components/ProductTable";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Dashboard Sidebar/Header */}
      <div className="border-b border-border/50 bg-card/30 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="p-2 rounded-xl hover:bg-muted/50 transition-colors">
              <LogOut className="h-5 w-5 text-muted-foreground rotate-180" />
            </Link>
            <div className="h-6 w-px bg-border/50" />
            <div className="flex items-center gap-2">
              <LayoutDashboard className="h-5 w-5 text-accent" />
              <span className="font-display text-lg tracking-tight">Studio Dashboard</span>
            </div>
          </div>
          <Button className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20 gap-2 px-6 h-9 text-sm">
            <Plus className="h-4 w-4" /> New Model
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-10 space-y-10">
        <Tabs defaultValue="models" className="w-full">
          <motion.div 
            initial="hidden" 
            animate="show" 
            variants={fadeUp}
            className="flex items-center justify-between mb-8"
          >
            <TabsList className="bg-muted/30 p-1 rounded-2xl border border-border/50 h-auto">
              <TabsTrigger value="models" className="rounded-xl px-6 py-2.5 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground flex gap-2">
                <Box className="h-4 w-4" /> 3D Models
              </TabsTrigger>
              <TabsTrigger value="orders" className="rounded-xl px-6 py-2.5 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground flex gap-2">
                <ShoppingBag className="h-4 w-4" /> Orders
              </TabsTrigger>
              <TabsTrigger value="categories" className="rounded-xl px-6 py-2.5 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground flex gap-2">
                <ListTree className="h-4 w-4" /> Categories
              </TabsTrigger>
              <TabsTrigger value="featured" className="rounded-xl px-6 py-2.5 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground flex gap-2">
                <Star className="h-4 w-4" /> Featured
              </TabsTrigger>
            </TabsList>
          </motion.div>

          <TabsContent value="models" className="space-y-10 mt-0 outline-none">
            {/* Stats Grid */}
            <motion.div 
              initial="hidden" 
              animate="show" 
              variants={{ show: { transition: { staggerChildren: 0.1 } } }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {[
                { label: "Total Models", value: "24", icon: Box },
                { label: "Active Prints", value: "12", icon: LayoutDashboard },
                { label: "Material Stock", value: "85%", icon: Filter },
                { label: "Avg. Print Time", value: "4.2h", icon: Search },
              ].map((stat, i) => (
                <motion.div 
                  key={i}
                  variants={fadeUp}
                  className="glass p-6 rounded-2xl border border-border/50 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">{stat.label}</span>
                    <stat.icon className="h-4 w-4 text-accent/50" />
                  </div>
                  <div className="text-2xl font-display">{stat.value}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Table Controls */}
            <motion.div 
              initial="hidden" 
              animate="show" 
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 items-center justify-between"
            >
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search models..." 
                  className="pl-10 bg-muted/30 border-border/50 rounded-xl"
                />
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Button variant="outline" className="rounded-xl border-border/50 gap-2 flex-1 sm:flex-none">
                  <Filter className="h-4 w-4" /> Filter
                </Button>
                <Button variant="outline" className="rounded-xl border-border/50 flex-1 sm:flex-none">
                  Export CSV
                </Button>
              </div>
            </motion.div>

            {/* Main Table */}
            <motion.div 
              initial="hidden" 
              animate="show" 
              variants={fadeUp}
            >
              <ProductTable />
            </motion.div>
          </TabsContent>

          <TabsContent value="orders" className="outline-none">
            <div className="glass p-12 rounded-3xl border border-border/50 text-center space-y-4">
              <div className="p-4 rounded-full bg-accent/10 w-fit mx-auto">
                <ShoppingBag className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-display text-2xl">Order Management</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Track and manage customer orders, update shipping status, and view transaction history.
              </p>
              <Button variant="outline" className="rounded-full border-border/50">View Documentation</Button>
            </div>
          </TabsContent>

          <TabsContent value="categories" className="outline-none">
            <div className="glass p-12 rounded-3xl border border-border/50 text-center space-y-4">
              <div className="p-4 rounded-full bg-accent/10 w-fit mx-auto">
                <ListTree className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-display text-2xl">Category Management</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Organize your models into categories, update homepage icons, and manage descriptions.
              </p>
              <Button variant="outline" className="rounded-full border-border/50">Edit Categories</Button>
            </div>
          </TabsContent>

          <TabsContent value="featured" className="outline-none">
            <div className="glass p-12 rounded-3xl border border-border/50 text-center space-y-4">
              <div className="p-4 rounded-full bg-accent/10 w-fit mx-auto">
                <Star className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-display text-2xl">Featured Models</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Select which models appear on the homepage hero and featured sections.
              </p>
              <Button variant="outline" className="rounded-full border-border/50">Manage Selection</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
