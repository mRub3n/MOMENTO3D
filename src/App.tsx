import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CategoriesProvider } from "@/context/CategoriesContext";
import Navbar from "@/components/Navbar";
import Index from "./pages/Index";
import Gallery from "./pages/Gallery";
import Configurator from "./pages/Configurator";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

const AppContent = () => {
  const location = useLocation();
  const isDashboard = location.pathname === "/dashboard";

  return (
    <>
      <ScrollToTop />
      {!isDashboard && <Navbar />}
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/configure/:productId" element={<Configurator />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

const App = () => (
  <TooltipProvider>
    <Sonner />
    <CategoriesProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </CategoriesProvider>
  </TooltipProvider>
);

export default App;
