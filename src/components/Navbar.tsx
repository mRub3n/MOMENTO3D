import { Link } from "react-router-dom";
import { Layers } from "lucide-react";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass-strong"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group" aria-label="Home">
          <Layers className="h-6 w-6 text-accent transition-transform duration-500 group-hover:rotate-12" aria-hidden="true" />
          <span className="font-display text-xl tracking-tight text-foreground">
            MOMENTO <span className="text-accent">3D</span>
          </span>
        </Link>

        <div className="flex items-center gap-8">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300">
            Home
          </Link>
          <Link to="/gallery" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300">
            Categories
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
