import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'À propos', path: '/a-propos' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 relative z-50">
          <span className="text-xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
            SAN'S DENTAL
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-teal-600",
                location.pathname + location.hash === link.path || (location.pathname === '/' && link.path === '/') ? "text-teal-600" : "text-slate-600"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="hidden lg:flex gap-2 text-slate-600" asChild>
            <a href="tel:674139413">
              <Phone className="w-4 h-4" />
              6 74 13 94 13
            </a>
          </Button>
          <Button size="sm" className="bg-teal-600 hover:bg-teal-700 hidden sm:flex" asChild>
            <Link to="/contact">Prendre RDV</Link>
          </Button>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600 relative z-50" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full bg-white border-b border-slate-200 pt-20 pb-8 px-4 shadow-xl md:hidden z-40"
          >
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "text-lg font-bold p-4 rounded-xl transition-colors",
                    (location.pathname + location.hash === link.path) || (location.pathname === '/' && link.path === '/') ? "bg-teal-50 text-teal-600" : "text-slate-600 hover:bg-slate-50"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-4">
                 <Button className="w-full h-14 bg-teal-600 font-bold text-lg rounded-xl" asChild>
                   <Link to="/contact">Prendre rendez-vous</Link>
                 </Button>
                 <a href="tel:674139413" className="flex items-center justify-center gap-2 p-4 text-slate-600 font-bold">
                    <Phone className="w-5 h-5" />
                    6 74 13 94 13
                 </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
